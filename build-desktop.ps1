$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
node build.cjs
if($LASTEXITCODE){throw "HTML build failed"}
if(!(Test-Path sdk/lib/net462)){
    Invoke-WebRequest -UseBasicParsing -Uri 'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.2903.40/microsoft.web.webview2.1.0.2903.40.nupkg' -OutFile webview.zip
    Expand-Archive -LiteralPath webview.zip -DestinationPath sdk
}
Add-Type -AssemblyName System.Drawing
$bmp=[Drawing.Bitmap]::new(128,128)
$g=[Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode='AntiAlias'
$path=[Drawing.Drawing2D.GraphicsPath]::new()
$path.AddArc(0,0,66,66,180,90)
$path.AddArc(62,0,66,66,270,90)
$path.AddArc(62,62,66,66,0,90)
$path.AddArc(0,62,66,66,90,90)
$path.CloseFigure()
$g.FillPath([Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(101,70,233)),$path)
$pen=[Drawing.Pen]::new([Drawing.Color]::White,10)
$pen.StartCap=$pen.EndCap='Round'
$g.DrawBezier($pen,21,85,78,-7,71,42,57,68)
$g.DrawBezier($pen,57,68,30,121,81,44,85,76)
$g.DrawBezier($pen,85,76,86,88,95,89,107,71)
$stream=[IO.MemoryStream]::new()
$bmp.Save($stream,[Drawing.Imaging.ImageFormat]::Png)
$writer=[IO.BinaryWriter]::new([IO.File]::Create("$PSScriptRoot\InkBoard.ico"))
$writer.Write([byte[]](0,0,1,0,1,0,128,128,0,0,1,0,32,0))
$writer.Write([int]$stream.Length)
$writer.Write([int]22)
$writer.Write($stream.ToArray())
$writer.Dispose()
$g.Dispose()
$bmp.Dispose()
$refs=@()
foreach($dll in 'Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.WinForms.dll'){
    $refs+="/reference:sdk/lib/net462/$dll"
    $refs+="/resource:sdk/lib/net462/$dll,$dll"
}
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ /out:InkBoard.exe /win32icon:InkBoard.ico /resource:InkBoard.html /resource:sdk/LICENSE.txt,LICENSE.txt /resource:sdk/NOTICE.txt,NOTICE.txt /resource:sdk/runtimes/win-x64/native/WebView2Loader.dll,WebView2Loader.dll @refs Desktop.cs
if($LASTEXITCODE){throw "Desktop build failed"}
