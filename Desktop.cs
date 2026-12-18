using System;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("InkBoard")]
[assembly: AssemblyProduct("InkBoard")]
[assembly: AssemblyVersion("1.0.0.0")]
static class Program {
    internal static bool test;
    internal static string root;
    internal static string log = Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"desktop-test.log");
    [System.Runtime.InteropServices.DllImport("user32.dll")]
    static extern bool SetProcessDpiAwarenessContext(IntPtr context);
    [STAThread] static void Main(string[] args) {
        test = args.Length==1 && args[0]=="--test";
        root = test ? Path.Combine(Path.GetTempPath(),"InkBoard-"+Guid.NewGuid()) :
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"InkBoard");
        bool first;
        using(var mutex=new Mutex(true,test?Guid.NewGuid().ToString():@"Local\InkBoard.Main",out first)) {
            if(!first){MessageBox.Show("InkBoard đang mở. Hãy chọn cửa sổ InkBoard trên thanh tác vụ.");return;}
            try {
                SetProcessDpiAwarenessContext(new IntPtr(-4));
                Application.EnableVisualStyles();
                var bin=Path.Combine(root,"Runtime-1.0.2903.40");
                var site=Path.Combine(root,"Site");
                Directory.CreateDirectory(bin);Directory.CreateDirectory(site);
                foreach(string file in new[]{"Microsoft.Web.WebView2.Core.dll","Microsoft.Web.WebView2.WinForms.dll","WebView2Loader.dll","LICENSE.txt","NOTICE.txt","InkBoard.html"}) {
                    var path=Path.Combine(file=="InkBoard.html"?site:bin,file);
                    using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream(file))
                    using(var output=File.Create(path)) stream.CopyTo(output);
                }
                AppDomain.CurrentDomain.AssemblyResolve+=(s,e)=>{
                    string name=new AssemblyName(e.Name).Name;
                    return name=="Microsoft.Web.WebView2.Core"||name=="Microsoft.Web.WebView2.WinForms"?
                        Assembly.LoadFrom(Path.Combine(bin,name+".dll")):null;
                };
                Run(bin,site);
            } catch(Exception e){Fail(e);}
        }
    }
    [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.NoInlining)]
    static void Run(string bin,string site){
        CoreWebView2Environment.SetLoaderDllFolderPath(bin);
        Application.Run(new Board(site));
    }
    internal static void Fail(Exception e){
        if(test)File.WriteAllText(log,e.ToString());
        else MessageBox.Show("Không thể khởi động InkBoard. Kiểm tra Microsoft Edge WebView2 Runtime.\n"+e.Message,"InkBoard");
        Environment.ExitCode=1;
    }
}
class Board:Form {
    readonly WebView2 view=new WebView2();
    bool closing,done,full,reloading;
    FormWindowState previous;
    const string url="https://inkboard.local/InkBoard.html";
    TaskCompletionSource<bool> saved;
    public Board(string site){
        Text="InkBoard";
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        MinimumSize=new Size(800,550);
        WindowState=FormWindowState.Maximized;
        if(Program.test){ShowInTaskbar=false;Opacity=0;WindowState=FormWindowState.Normal;}
        view.Dock=DockStyle.Fill;Controls.Add(view);
        Shown+=async (s,e)=>{
            try{
                var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(Program.root,"Data"));
                await view.EnsureCoreWebView2Async(env);
                var web=view.CoreWebView2;
                web.SetVirtualHostNameToFolderMapping("inkboard.local",site,CoreWebView2HostResourceAccessKind.Deny);
                web.Settings.AreDefaultContextMenusEnabled=false;
                web.Settings.IsZoomControlEnabled=false;
                web.Settings.IsPinchZoomEnabled=false;
                web.Settings.AreBrowserAcceleratorKeysEnabled=false;
                web.NavigationStarting+=(sender,a)=>{if(a.Uri!=url)a.Cancel=true;};
                web.NewWindowRequested+=(sender,a)=>a.Handled=true;
                web.WebMessageReceived+=(sender,a)=>{
                    if(a.Source==url&&saved!=null)saved.TrySetResult(a.WebMessageAsJson=="\"saved\"");
                };
                web.ContainsFullScreenElementChanged+=(sender,a)=>{
                    if(full==web.ContainsFullScreenElement)return;
                    full=!full;
                    if(full)previous=WindowState;
                    WindowState=FormWindowState.Normal;
                    FormBorderStyle=full?FormBorderStyle.None:FormBorderStyle.Sizable;
                    WindowState=full?FormWindowState.Maximized:previous;
                };
                if(Program.test)web.NavigationCompleted+=Test;
                web.Navigate(url);
            }catch(Exception error){Program.Fail(error);done=true;Close();}
        };
        FormClosing+=ClosingBoard;
    }
    async void Test(object sender,CoreWebView2NavigationCompletedEventArgs args){
        try{
            if(!args.IsSuccess)throw new Exception(args.WebErrorStatus.ToString());
            for(int i=0;i<100;i++){
                if(await view.ExecuteScriptAsync("!$('library').disabled")=="true")break;
                await Task.Delay(100);
            }
            if(!reloading){
            await view.ExecuteScriptAsync("importBook({format:'InkBoard/1',name:'Test',idx:0,pages:[page([{k:'line',a:[1,2,30,40],w:3,c:'blue'}])]})");
            for(int i=0;i<100;i++){
                if(await view.ExecuteScriptAsync("$('name').value==='Test'")=="true")break;
                await Task.Delay(100);
            }
            reloading=true;
            view.Reload();
            return;
            }
            string state=await view.ExecuteScriptAsync("$('line').click();[$('name').value,tool,cur().items[0].k,catalog.notes.length]");
            if(state!="[\"Test\",\"line\",\"line\",2]")throw new Exception(state);
            Close();
        }catch(Exception error){Program.Fail(error);done=true;Close();}
    }
    async void ClosingBoard(object sender,FormClosingEventArgs e){
        if(done||view.CoreWebView2==null)return;
        e.Cancel=true;
        if(closing)return;
        closing=true;view.Enabled=false;
        saved=new TaskCompletionSource<bool>();
        bool ok=false;
        try {
            await view.ExecuteScriptAsync(@"(()=>{
                if(typeof save!=='function'||$('library').disabled){chrome.webview.postMessage('skip');return}
                const tx=save();
                if(!tx){chrome.webview.postMessage('failed');return}
                tx.addEventListener('complete',()=>chrome.webview.postMessage('saved'));
                tx.addEventListener('abort',()=>chrome.webview.postMessage('failed'));
            })()");
            await Task.WhenAny(saved.Task,Task.Delay(6000));
            ok=saved.Task.IsCompleted&&saved.Task.Result;
        }catch{}
        if(Program.test)File.WriteAllText(Program.log,ok?"PASS import, reload, line, IndexedDB commit":"FAIL save");
        if(ok||Program.test||MessageBox.Show("Chưa xác nhận được việc lưu bài. Vẫn đóng ứng dụng?","InkBoard",MessageBoxButtons.YesNo,MessageBoxIcon.Warning,MessageBoxDefaultButton.Button2)==DialogResult.Yes){
            done=true;BeginInvoke(new Action(Close));
        }else{view.Enabled=true;closing=false;}
    }
}
