param([string]$PhotoFolder=(Join-Path $PSScriptRoot '../../Banksy'))
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$projectRoot=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$sourceRoot=[IO.Path]::GetFullPath($PhotoFolder)
$dest=Join-Path $projectRoot 'images/local'
New-Item -ItemType Directory -Path $dest -Force | Out-Null
$map=[ordered]@{}
$hashes=@()
$codec=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$parameters=New-Object Drawing.Imaging.EncoderParameters 1
$parameters.Param[0]=New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality),([long]88)
$inputs=@(1..35 | ForEach-Object { [PSCustomObject]@{file="$_.jpg";source="$_.jpg"} })
$inputs+=@('12-2','18-2','23-2','24-2','25-2','26-2','27-2','28-2','30-2','31-2','32-2','33-2','4-2','4-3','6-2') | ForEach-Object { [PSCustomObject]@{file="$_.jpg";source=if($_ -eq '12-2'){'12-2 Ukraine murals.jpg'}else{"$_.jpg"}} }
$inputs+=@([PSCustomObject]@{file='girl-with-balloon.jpg';source='Girl with balloon.jpg'},[PSCustomObject]@{file='love-is-in-the-bin.jpg';source='Love is in the bin.jpg'},[PSCustomObject]@{file='flower-in-gun-reference.jpg';source='Flower in Gun Banksy.png'})
foreach($item in $inputs){
 $name=$item.file
 $source=Join-Path $sourceRoot $item.source
 if(-not(Test-Path -LiteralPath $source)){continue}
 $hashes+=[PSCustomObject]@{file=$name;source=$item.source;sha256=(Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash;publicApproved='false'}
 if($name -eq '21.jpg'){continue}
 $map[$name]="images/local/$name"
 # Existing full-frame derivatives remain unchanged; only new inputs are prepared.
 if(Test-Path -LiteralPath (Join-Path $dest $name)){continue}
 $im=[Drawing.Image]::FromFile($source)
 # Respect the camera's EXIF orientation, keeping the entire photograph.
 try{$orientation=[BitConverter]::ToUInt16($im.GetPropertyItem(274).Value,0)}catch{$orientation=1}
 switch($orientation){2{$im.RotateFlip([Drawing.RotateFlipType]::RotateNoneFlipX)}3{$im.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)}4{$im.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipX)}5{$im.RotateFlip([Drawing.RotateFlipType]::Rotate90FlipX)}6{$im.RotateFlip([Drawing.RotateFlipType]::Rotate90FlipNone)}7{$im.RotateFlip([Drawing.RotateFlipType]::Rotate270FlipX)}8{$im.RotateFlip([Drawing.RotateFlipType]::Rotate270FlipNone)}}
 $scale=[Math]::Min([double]1,2000.0/[Math]::Max($im.Width,$im.Height))
 $width=[Math]::Max(1,[int][Math]::Round($im.Width*$scale));$height=[Math]::Max(1,[int][Math]::Round($im.Height*$scale))
 $output=New-Object Drawing.Bitmap $width,$height
 $g=[Drawing.Graphics]::FromImage($output)
 $g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
 $g.DrawImage($im,0,0,$width,$height)
 $output.Save((Join-Path $dest $name),$codec,$parameters)
 $g.Dispose();$output.Dispose();$im.Dispose()
 $map[$name]="images/local/$name"
}
if($map.Contains('19.jpg')){$map['21.jpg']=$map['19.jpg']}
$json=ConvertTo-Json -InputObject $map -Depth 3
[IO.File]::WriteAllText((Join-Path $projectRoot 'local-assets.js'),"/* LOCAL CLASSROOM ONLY. Not included in public build. */`nwindow.BANKSY_LOCAL = $json;`n",[Text.UTF8Encoding]::new($false))
$hashes | Export-Csv -LiteralPath (Join-Path $projectRoot 'docs/PHOTO_HASHES.csv') -NoTypeInformation -Encoding utf8
Write-Output "Local manifest ready. 52 distinct photographs and supplied images; original source files unchanged."
