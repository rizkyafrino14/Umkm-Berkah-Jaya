$ErrorActionPreference = "Continue"

$base = "d:\laragon2\www\umkm\video\vibeit-build"
$assets = "$base\assets"
$outDir = "d:\laragon2\www\umkm\video"
$gambar = "d:\laragon2\www\umkm\poster\gambar"
$showcase = "d:\laragon2\www\umkm\video\berkah-jaya-showcase-final-2-ringan.mp4"

# Use relative paths from $base so ffmpeg drawtext never has drive-letter colon issues
Push-Location $base

$fb = "assets/arialbd.ttf"
$fr = "assets/arial.ttf"

$cBg = "0x17120f"
$cGold = "0xcf9d63"
$cCream = "0xefe7da"
$cMuted = "0xb8aa98"

function Build-Format {
    param(
        [string]$mode, # "land" or "vert"
        [int]$W,
        [int]$H,
        [string]$finalName
    )

    $tmp = "$base\tmp_$mode"
    New-Item -ItemType Directory -Force -Path $tmp | Out-Null
    $t = "tmp_$mode"

    Write-Host "=== Building $mode ($W x $H) ==="

    # ------------------------------------------------------------
    # Scene 1: Opening & Official Identity (18s)
    # ------------------------------------------------------------
    if ($mode -eq "land") {
        $fc1 = @"
color=c=${cBg}:s=${W}x${H}:d=18:r=30[bg];
[0:v]scale=-1:150[uii];
[1:v]scale=-1:150[smk];
[2:v]scale=-1:150[bj];
[bg][uii]overlay=x=(W/2)-310:y=150[v1];
[v1][smk]overlay=x=(W/2)-75:y=150[v2];
[v2][bj]overlay=x=(W/2)+160:y=150[v3];
[v3]drawbox=x=360:y=350:w=1200:h=3:color=${cGold}@0.8:t=fill,
drawtext=fontfile=${fb}:text='VIBEIT 2026':fontcolor=${cGold}:fontsize=118:x=(w-text_w)/2:y=410:alpha='if(lt(t,1),t,1)',
drawtext=fontfile=${fb}:text='INFORMATICS EXPO UII':fontcolor=${cCream}:fontsize=48:x=(w-text_w)/2:y=555:alpha='if(lt(t,1.5),max(0,(t-0.5)),1)',
drawtext=fontfile=${fr}:text='Landing Page Vibe Coding  |  UMKM Kulit Dimsum & Lumpia':fontcolor=${cMuted}:fontsize=34:x=(w-text_w)/2:y=635:alpha='if(lt(t,2),max(0,(t-1)),1)',
drawtext=fontfile=${fb}:text='BERKAH JAYA':fontcolor=${cCream}:fontsize=60:x=(w-text_w)/2:y=730:alpha='if(lt(t,2.5),max(0,(t-1.5)),1)',
drawtext=fontfile=${fr}:text='SMK Negeri 1 Tengaran':fontcolor=${cGold}:fontsize=36:x=(w-text_w)/2:y=820:alpha='if(lt(t,3),max(0,(t-2)),1)',
fade=t=in:st=0:d=1,fade=t=out:st=17:d=1[v]
"@
    } else {
        $fc1 = @"
color=c=${cBg}:s=${W}x${H}:d=18:r=30[bg];
[0:v]scale=-1:170[uii];
[1:v]scale=-1:170[smk];
[2:v]scale=-1:170[bj];
[bg][uii]overlay=x=(W/2)-310:y=290[v1];
[v1][smk]overlay=x=(W/2)-85:y=290[v2];
[v2][bj]overlay=x=(W/2)+140:y=290[v3];
[v3]drawbox=x=160:y=530:w=760:h=3:color=${cGold}@0.8:t=fill,
drawtext=fontfile=${fb}:text='VIBEIT 2026':fontcolor=${cGold}:fontsize=110:x=(w-text_w)/2:y=630:alpha='if(lt(t,1),t,1)',
drawtext=fontfile=${fb}:text='INFORMATICS EXPO UII':fontcolor=${cCream}:fontsize=44:x=(w-text_w)/2:y=775:alpha='if(lt(t,1.5),max(0,(t-0.5)),1)',
drawtext=fontfile=${fr}:text='Landing Page Vibe Coding':fontcolor=${cMuted}:fontsize=36:x=(w-text_w)/2:y=880:alpha='if(lt(t,2),max(0,(t-1)),1)',
drawtext=fontfile=${fr}:text='UMKM Kulit Dimsum & Lumpia':fontcolor=${cMuted}:fontsize=34:x=(w-text_w)/2:y=935:alpha='if(lt(t,2),max(0,(t-1)),1)',
drawtext=fontfile=${fb}:text='BERKAH JAYA':fontcolor=${cCream}:fontsize=68:x=(w-text_w)/2:y=1080:alpha='if(lt(t,2.5),max(0,(t-1.5)),1)',
drawtext=fontfile=${fr}:text='SMK Negeri 1 Tengaran':fontcolor=${cGold}:fontsize=40:x=(w-text_w)/2:y=1180:alpha='if(lt(t,3),max(0,(t-2)),1)',
fade=t=in:st=0:d=1,fade=t=out:st=17:d=1[v]
"@
    }
    $fc1 = ($fc1 -replace "`r?`n", "")
    & ffmpeg -y -loop 1 -t 18 -i "assets/logo-uii.png" -loop 1 -t 18 -i "assets/logo-smk.png" -loop 1 -t 18 -i "assets/logo-bj.png" `
        -f lavfi -t 18 -i "anullsrc=channel_layout=stereo:sample_rate=48000" `
        -filter_complex $fc1 -map "[v]" -map 3:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest "$t/s1.mp4" 2>$null
    if ($LASTEXITCODE -ne 0) { throw "Scene 1 ($mode) failed" }

    # ------------------------------------------------------------
    # Scene 2: Identitas Tim & Guru Pembimbing (20s)
    # ------------------------------------------------------------
    if ($mode -eq "land") {
        $fc2 = @"
color=c=${cBg}:s=${W}x${H}:d=20:r=30[bg];
[0:v]scale=-1:80[uii];
[1:v]scale=-1:80[smk];
[2:v]scale=340:430:force_original_aspect_ratio=increase,crop=340:430[p1];
[3:v]scale=340:430:force_original_aspect_ratio=increase,crop=340:430[p2];
[4:v]scale=340:430:force_original_aspect_ratio=increase,crop=340:430[p3];
[bg][uii]overlay=x=70:y=45[v1];
[v1][smk]overlay=x=170:y=45[v2];
[v2]drawtext=fontfile=${fb}:text='IDENTITAS TIM':fontcolor=${cGold}:fontsize=56:x=(w-text_w)/2:y=70,
drawtext=fontfile=${fr}:text='SMK Negeri 1 Tengaran  |  VIBEIT 2026':fontcolor=${cMuted}:fontsize=28:x=(w-text_w)/2:y=140,
drawbox=x=250:y=250:w=360:h=450:color=${cGold}:t=fill,
drawbox=x=780:y=250:w=360:h=450:color=${cGold}:t=fill,
drawbox=x=1310:y=250:w=360:h=450:color=${cGold}:t=fill[v3];
[v3][p1]overlay=x=260:y=260[v4];
[v4][p2]overlay=x=790:y=260[v5];
[v5][p3]overlay=x=1320:y=260[v6];
[v6]drawtext=fontfile=${fb}:text='Rizky Mustafa Afrino':fontcolor=${cCream}:fontsize=32:x=430-(text_w/2):y=735,
drawtext=fontfile=${fr}:text='Ketua Tim':fontcolor=${cGold}:fontsize=28:x=430-(text_w/2):y=780,
drawtext=fontfile=${fb}:text='Ali Hafizh Adika':fontcolor=${cCream}:fontsize=32:x=960-(text_w/2):y=735,
drawtext=fontfile=${fr}:text='Anggota Tim':fontcolor=${cGold}:fontsize=28:x=960-(text_w/2):y=780,
drawtext=fontfile=${fb}:text='Imam Muthohar, S.Pd.Kom':fontcolor=${cCream}:fontsize=30:x=1490-(text_w/2):y=735,
drawtext=fontfile=${fr}:text='Guru Pembimbing':fontcolor=${cGold}:fontsize=28:x=1490-(text_w/2):y=780,
fade=t=in:st=0:d=1,fade=t=out:st=19:d=1[v]
"@
    } else {
        $fc2 = @"
color=c=${cBg}:s=${W}x${H}:d=20:r=30[bg];
[0:v]scale=-1:80[uii];
[1:v]scale=-1:80[smk];
[2:v]scale=260:320:force_original_aspect_ratio=increase,crop=260:320[p1];
[3:v]scale=260:320:force_original_aspect_ratio=increase,crop=260:320[p2];
[4:v]scale=260:320:force_original_aspect_ratio=increase,crop=260:320[p3];
[bg][uii]overlay=x=60:y=60[v1];
[v1][smk]overlay=x=160:y=60[v2];
[v2]drawtext=fontfile=${fb}:text='IDENTITAS TIM':fontcolor=${cGold}:fontsize=60:x=(w-text_w)/2:y=200,
drawtext=fontfile=${fr}:text='SMK Negeri 1 Tengaran':fontcolor=${cMuted}:fontsize=32:x=(w-text_w)/2:y=275,
drawbox=x=110:y=390:w=280:h=340:color=${cGold}:t=fill,
drawbox=x=110:y=830:w=280:h=340:color=${cGold}:t=fill,
drawbox=x=110:y=1270:w=280:h=340:color=${cGold}:t=fill[v3];
[v3][p1]overlay=x=120:y=400[v4];
[v4][p2]overlay=x=120:y=840[v5];
[v5][p3]overlay=x=120:y=1280[v6];
[v6]drawtext=fontfile=${fb}:text='Rizky Mustafa Afrino':fontcolor=${cCream}:fontsize=40:x=440:y=505,
drawtext=fontfile=${fr}:text='Ketua Tim':fontcolor=${cGold}:fontsize=34:x=440:y=565,
drawtext=fontfile=${fb}:text='Ali Hafizh Adika':fontcolor=${cCream}:fontsize=40:x=440:y=945,
drawtext=fontfile=${fr}:text='Anggota Tim':fontcolor=${cGold}:fontsize=34:x=440:y=1005,
drawtext=fontfile=${fb}:text='Imam Muthohar, S.Pd.Kom':fontcolor=${cCream}:fontsize=36:x=440:y=1385,
drawtext=fontfile=${fr}:text='Guru Pembimbing':fontcolor=${cGold}:fontsize=34:x=440:y=1445,
fade=t=in:st=0:d=1,fade=t=out:st=19:d=1[v]
"@
    }
    $fc2 = ($fc2 -replace "`r?`n", "")
    & ffmpeg -y -loop 1 -t 20 -i "assets/logo-uii.png" -loop 1 -t 20 -i "assets/logo-smk.png" `
        -loop 1 -t 20 -i "assets/rizky.png" -loop 1 -t 20 -i "assets/ali.jpg" -loop 1 -t 20 -i "assets/imam.png" `
        -f lavfi -t 20 -i "anullsrc=channel_layout=stereo:sample_rate=48000" `
        -filter_complex $fc2 -map "[v]" -map 5:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest "$t/s2.mp4" 2>$null
    if ($LASTEXITCODE -ne 0) { throw "Scene 2 ($mode) failed" }

    # ------------------------------------------------------------
    # Scene 3: Product Overview (20s)
    # ------------------------------------------------------------
    if ($mode -eq "land") {
        $fc3 = @"
[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=20:5,eq=brightness=-0.35[bg];
[0:v]scale=980:-1[fg];
[1:v]scale=-1:75[bj];
[bg][fg]overlay=x=80:y=(H-h)/2+30[v1];
[v1][bj]overlay=x=1140:y=170[v2];
[v2]drawtext=fontfile=${fb}:text='PRODUCT OVERVIEW':fontcolor=${cGold}:fontsize=32:x=1235:y=185,
drawtext=fontfile=${fb}:text='Berkah Jaya':fontcolor=${cCream}:fontsize=72:x=1140:y=290,
drawtext=fontfile=${fr}:text='Landing page interaktif 3D untuk':fontcolor=${cMuted}:fontsize=34:x=1140:y=400,
drawtext=fontfile=${fr}:text='UMKM Kulit Dimsum & Lumpia':fontcolor=${cMuted}:fontsize=34:x=1140:y=450,
drawtext=fontfile=${fr}:text='dari Tengaran, Jawa Tengah.':fontcolor=${cMuted}:fontsize=34:x=1140:y=500,
drawtext=fontfile=${fb}:text='- 3 ukuran, mulai Rp9.000':fontcolor=${cCream}:fontsize=34:x=1140:y=590,
drawtext=fontfile=${fb}:text='- Visualisasi 3D berbasis scroll':fontcolor=${cCream}:fontsize=34:x=1140:y=650,
drawtext=fontfile=${fb}:text='- Pesan langsung via WhatsApp':fontcolor=${cCream}:fontsize=34:x=1140:y=710,
drawtext=fontfile=${fr}:text='berkahjaya.rplxsata.com':fontcolor=${cGold}:fontsize=34:x=1140:y=800,
fade=t=in:st=0:d=1,fade=t=out:st=19:d=1[v]
"@
    } else {
        $fc3 = @"
[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=20:5,eq=brightness=-0.38[bg];
[0:v]scale=940:-1[fg];
[1:v]scale=-1:100[bj];
[bg][bj]overlay=x=(W-w)/2:y=180[v1];
[v1][fg]overlay=x=(W-w)/2:y=540[v2];
[v2]drawtext=fontfile=${fb}:text='PRODUCT OVERVIEW':fontcolor=${cGold}:fontsize=36:x=(w-text_w)/2:y=320,
drawtext=fontfile=${fb}:text='Berkah Jaya':fontcolor=${cCream}:fontsize=82:x=(w-text_w)/2:y=380,
drawtext=fontfile=${fr}:text='UMKM Kulit Dimsum & Lumpia':fontcolor=${cMuted}:fontsize=38:x=(w-text_w)/2:y=1180,
drawtext=fontfile=${fb}:text='- 3 ukuran, mulai Rp9.000':fontcolor=${cCream}:fontsize=38:x=(w-text_w)/2:y=1290,
drawtext=fontfile=${fb}:text='- Visualisasi 3D berbasis scroll':fontcolor=${cCream}:fontsize=38:x=(w-text_w)/2:y=1360,
drawtext=fontfile=${fb}:text='- Pesan langsung via WhatsApp':fontcolor=${cCream}:fontsize=38:x=(w-text_w)/2:y=1430,
drawtext=fontfile=${fr}:text='berkahjaya.rplxsata.com':fontcolor=${cGold}:fontsize=40:x=(w-text_w)/2:y=1560,
fade=t=in:st=0:d=1,fade=t=out:st=19:d=1[v]
"@
    }
    $fc3 = ($fc3 -replace "`r?`n", "")
    & ffmpeg -y -loop 1 -t 20 -i "$gambar\hero.jpg" -loop 1 -t 20 -i "assets/logo-bj.png" `
        -f lavfi -t 20 -i "anullsrc=channel_layout=stereo:sample_rate=48000" `
        -filter_complex $fc3 -map "[v]" -map 2:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest "$t/s3.mp4" 2>$null
    if ($LASTEXITCODE -ne 0) { throw "Scene 3 ($mode) failed" }

    # ------------------------------------------------------------
    # Scene 4a, 4b, 4c: 3 Feature Highlights (10s each = 30s)
    # ------------------------------------------------------------
    $features = @(
        @{ file = "isi.jpg";    out = "s4a.mp4"; tag = "FITUR 01"; title = "Cerita 3D Mengikuti Scroll"; desc = "Kulit dimsum bergerak interaktif dari talenan hingga diisi." },
        @{ file = "kukus.jpg";  out = "s4b.mp4"; tag = "FITUR 02"; title = "Visualisasi Kukusan Bambu";  desc = "Lipatan dimsum & kukusan 3D dirender ringan dengan Three.js." },
        @{ file = "hitung.jpg"; out = "s4c.mp4"; tag = "FITUR 03"; title = "Kalkulator & Order WhatsApp"; desc = "Hitung kebutuhan pak, estimasi harga, lalu kirim ke WA." }
    )
    foreach ($ft in $features) {
        if ($mode -eq "land") {
            $fcF = @"
[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=18:5,eq=brightness=-0.38[bg];
[0:v]scale=1160:-1[fg];
[bg][fg]overlay=x=(W-w)/2:y=200[v1];
[v1]drawtext=fontfile=${fb}:text='$($ft.tag)':fontcolor=${cGold}:fontsize=34:x=(w-text_w)/2:y=70,
drawtext=fontfile=${fb}:text='$($ft.title)':fontcolor=${cCream}:fontsize=54:x=(w-text_w)/2:y=115,
drawtext=fontfile=${fr}:text='$($ft.desc)':fontcolor=${cMuted}:fontsize=34:x=(w-text_w)/2:y=920,
fade=t=in:st=0:d=0.6,fade=t=out:st=9.4:d=0.6[v]
"@
        } else {
            $fcF = @"
[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=18:5,eq=brightness=-0.38[bg];
[0:v]scale=960:-1[fg];
[bg][fg]overlay=x=(W-w)/2:y=(H-h)/2[v1];
[v1]drawtext=fontfile=${fb}:text='$($ft.tag)':fontcolor=${cGold}:fontsize=40:x=(w-text_w)/2:y=360,
drawtext=fontfile=${fb}:text='$($ft.title)':fontcolor=${cCream}:fontsize=52:x=(w-text_w)/2:y=430,
drawtext=fontfile=${fr}:text='$($ft.desc)':fontcolor=${cMuted}:fontsize=30:x=(w-text_w)/2:y=1410,
fade=t=in:st=0:d=0.6,fade=t=out:st=9.4:d=0.6[v]
"@
        }
        $fcF = ($fcF -replace "`r?`n", "")
        & ffmpeg -y -loop 1 -t 10 -i "$gambar\$($ft.file)" `
            -f lavfi -t 10 -i "anullsrc=channel_layout=stereo:sample_rate=48000" `
            -filter_complex $fcF -map "[v]" -map 1:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest "$t/$($ft.out)" 2>$null
        if ($LASTEXITCODE -ne 0) { throw "Feature $($ft.out) ($mode) failed" }
    }

    # ------------------------------------------------------------
    # Scene 5: Full Showcase Demo Video (93.5s) with original audio
    # ------------------------------------------------------------
    if ($mode -eq "land") {
        $fc5 = @"
[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=25:5,eq=brightness=-0.35,fps=30[bg];
[0:v]scale=-1:${H},fps=30[fg];
[1:v]scale=-1:80[uii];
[2:v]scale=-1:80[smk];
[bg][fg]overlay=x=(W-w)/2:y=0[v1];
[v1][uii]overlay=x=60:y=50[v2];
[v2][smk]overlay=x=160:y=50[v3];
[v3]drawtext=fontfile=${fb}:text='DEMO KARYA':fontcolor=${cGold}:fontsize=34:x=60:y=165,
drawtext=fontfile=${fb}:text='Berkah Jaya':fontcolor=${cCream}:fontsize=48:x=60:y=215,
drawtext=fontfile=${fr}:text='berkahjaya.rplxsata.com':fontcolor=${cMuted}:fontsize=28:x=60:y=280,
drawtext=fontfile=${fb}:text='VIBEIT 2026':fontcolor=${cGold}:fontsize=34:x=W-text_w-60:y=60,
drawtext=fontfile=${fr}:text='SMK Negeri 1 Tengaran':fontcolor=${cCream}:fontsize=28:x=W-text_w-60:y=110[v]
"@
        $fc5 = ($fc5 -replace "`r?`n", "")
        & ffmpeg -y -i "$showcase" -i "assets/logo-uii.png" -i "assets/logo-smk.png" `
            -filter_complex $fc5 -map "[v]" -map 0:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -ar 48000 -b:a 128k "$t/s5.mp4" 2>$null
    } else {
        & ffmpeg -y -i "$showcase" -vf "scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=30" `
            -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -ar 48000 -b:a 128k "$t/s5.mp4" 2>$null
    }
    if ($LASTEXITCODE -ne 0) { throw "Scene 5 ($mode) failed" }

    # ------------------------------------------------------------
    # Scene 6: Outro (13.5s)
    # ------------------------------------------------------------
    if ($mode -eq "land") {
        $fc6 = @"
color=c=${cBg}:s=${W}x${H}:d=13.5:r=30[bg];
[0:v]scale=-1:130[uii];
[1:v]scale=-1:130[smk];
[2:v]scale=-1:130[bj];
[bg][uii]overlay=x=(W/2)-270:y=180[v1];
[v1][smk]overlay=x=(W/2)-65:y=180[v2];
[v2][bj]overlay=x=(W/2)+140:y=180[v3];
[v3]drawbox=x=420:y=360:w=1080:h=3:color=${cGold}@0.8:t=fill,
drawtext=fontfile=${fb}:text='TERIMA KASIH':fontcolor=${cGold}:fontsize=96:x=(w-text_w)/2:y=430,
drawtext=fontfile=${fb}:text='berkahjaya.rplxsata.com':fontcolor=${cCream}:fontsize=50:x=(w-text_w)/2:y=560,
drawtext=fontfile=${fr}:text='VIBEIT 2026  |  Informatics Expo UII  |  SMK Negeri 1 Tengaran':fontcolor=${cMuted}:fontsize=32:x=(w-text_w)/2:y=660,
drawtext=fontfile=${fr}:text='Rizky Mustafa Afrino  -  Ali Hafizh Adika  -  Imam Muthohar, S.Pd.Kom':fontcolor=${cMuted}:fontsize=28:x=(w-text_w)/2:y=720,
fade=t=in:st=0:d=1,fade=t=out:st=12:d=1.5[v]
"@
    } else {
        $fc6 = @"
color=c=${cBg}:s=${W}x${H}:d=13.5:r=30[bg];
[0:v]scale=-1:145[uii];
[1:v]scale=-1:145[smk];
[2:v]scale=-1:145[bj];
[bg][uii]overlay=x=(W/2)-275:y=360[v1];
[v1][smk]overlay=x=(W/2)-72:y=360[v2];
[v2][bj]overlay=x=(W/2)+130:y=360[v3];
[v3]drawbox=x=160:y=570:w=760:h=3:color=${cGold}@0.8:t=fill,
drawtext=fontfile=${fb}:text='TERIMA KASIH':fontcolor=${cGold}:fontsize=88:x=(w-text_w)/2:y=680,
drawtext=fontfile=${fb}:text='berkahjaya.rplxsata.com':fontcolor=${cCream}:fontsize=48:x=(w-text_w)/2:y=820,
drawtext=fontfile=${fr}:text='VIBEIT 2026  |  Informatics Expo UII':fontcolor=${cMuted}:fontsize=32:x=(w-text_w)/2:y=930,
drawtext=fontfile=${fr}:text='SMK Negeri 1 Tengaran':fontcolor=${cGold}:fontsize=34:x=(w-text_w)/2:y=990,
drawtext=fontfile=${fr}:text='Rizky Mustafa Afrino  -  Ali Hafizh Adika':fontcolor=${cMuted}:fontsize=28:x=(w-text_w)/2:y=1080,
drawtext=fontfile=${fr}:text='Pembimbing: Imam Muthohar, S.Pd.Kom':fontcolor=${cMuted}:fontsize=28:x=(w-text_w)/2:y=1130,
fade=t=in:st=0:d=1,fade=t=out:st=12:d=1.5[v]
"@
    }
    $fc6 = ($fc6 -replace "`r?`n", "")
    & ffmpeg -y -loop 1 -t 13.5 -i "assets/logo-uii.png" -loop 1 -t 13.5 -i "assets/logo-smk.png" -loop 1 -t 13.5 -i "assets/logo-bj.png" `
        -f lavfi -t 13.5 -i "anullsrc=channel_layout=stereo:sample_rate=48000" `
        -filter_complex $fc6 -map "[v]" -map 3:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest "$t/s6.mp4" 2>$null
    if ($LASTEXITCODE -ne 0) { throw "Scene 6 ($mode) failed" }

    # ------------------------------------------------------------
    # Concat all scenes into final MP4
    # ------------------------------------------------------------
    $listFile = "$tmp\concat.txt"
    @(
        "file 's1.mp4'",
        "file 's2.mp4'",
        "file 's3.mp4'",
        "file 's4a.mp4'",
        "file 's4b.mp4'",
        "file 's4c.mp4'",
        "file 's5.mp4'",
        "file 's6.mp4'"
    ) | Set-Content -Path $listFile -Encoding ASCII

    & ffmpeg -y -f concat -safe 0 -i "$t/concat.txt" -c copy "$outDir\$finalName" 2>$null
    if ($LASTEXITCODE -ne 0) { throw "Concat ($mode) failed" }
    Write-Host "DONE: $outDir\$finalName"
}

Build-Format -mode "land" -W 1920 -H 1080 -finalName "vibeit-berkah-jaya-landscape-16x9.mp4"
Build-Format -mode "vert" -W 1080 -H 1920 -finalName "vibeit-berkah-jaya-vertical-9x16.mp4"

Pop-Location
