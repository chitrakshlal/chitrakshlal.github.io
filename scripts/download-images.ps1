# ------------------------------------------------------------
# Downloads images from the old site into public\. Safe to re-run:
# files that already exist are skipped.
# ------------------------------------------------------------
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)

$base = 'https://chitraksh-lal-portfolio.vercel.app/assets'
$projectImages = [ordered]@{
  'launcher-design-and-fabrication/1.png' = "$base/aeronautical/exploded-view-high-slrpny.png"
  'launcher-design-and-fabrication/2.png' = "$base/aeronautical/catapualt-high.png"
  'launcher-design-and-fabrication/3.png' = "$base/aeronautical/drafting-high-qr3720.png"
  'launcher-design-and-fabrication/4.jpg' = "$base/aeronautical/whatsapp-image-2026-05-10-at-1-47-54-pm-high-ki8uqf.jpg"

  'glider-design-and-fabrication/1.jpg' = "$base/aeronautical/whatsapp-image-2026-05-10-at-1-47-54-pm-1-standard.jpg"
  'glider-design-and-fabrication/2.png' = "$base/aeronautical/profile-analysis-high.png"
  'glider-design-and-fabrication/3.jpg' = "$base/aeronautical/whatsapp-image-2026-05-28-at-12-27-13-pm-high.jpg"
  'glider-design-and-fabrication/4.jpg' = "$base/aeronautical/whatsapp-image-2026-05-28-at-12-27-52-pm-high-fxjo6n.jpg"
  'glider-design-and-fabrication/5.jpg' = "$base/aeronautical/whatsapp-image-2026-05-28-at-12-27-39-pm-high.jpg"
  'glider-design-and-fabrication/6.jpg' = "$base/aeronautical/whatsapp-image-2026-05-28-at-12-27-23-pm-high-puxvm4.jpg"

  'catapult-seat-concept/1.jpg' = "$base/aeronautical/whatsapp-image-2026-05-10-at-2-18-29-pm-standard.jpg"
  'catapult-seat-concept/2.jpg' = "$base/aeronautical/photo_2026-05-10_14-24-02-high-3wr45x.jpg"
  'catapult-seat-concept/3.jpg' = "$base/aeronautical/whatsapp-image-2026-05-10-at-2-18-29-pm-1-high-e9opoe.jpg"
  'catapult-seat-concept/4.jpg' = "$base/aeronautical/whatsapp-image-2026-05-10-at-2-18-29-pm-2-high-lart4b.jpg"

  'aircraft-electrical-system-digital-twin/1.jpg' = "$base/projects/aircraft-electrical-system-digital-twin/1781284933339.jpg"
  'aircraft-electrical-system-digital-twin/2.jpg' = "$base/projects/aircraft-electrical-system-digital-twin/1781284933379.jpg"
  'aircraft-electrical-system-digital-twin/3.jpg' = "$base/projects/aircraft-electrical-system-digital-twin/1781284933563.jpg"
  'aircraft-electrical-system-digital-twin/4.jpg' = "$base/projects/aircraft-electrical-system-digital-twin/1781284934232.jpg"

  'aircraft-maintenance-manual-rag-chatbot/1.jpg' = "$base/projects/aircraft-maintenance-manual-rag-chatbot/1781281496370.jpg"
  'aircraft-maintenance-manual-rag-chatbot/2.jpg' = "$base/projects/aircraft-maintenance-manual-rag-chatbot/1781281496479.jpg"
  'aircraft-maintenance-manual-rag-chatbot/3.jpg' = "$base/projects/aircraft-maintenance-manual-rag-chatbot/1781281496532.jpg"
  'aircraft-maintenance-manual-rag-chatbot/4.jpg' = "$base/projects/aircraft-maintenance-manual-rag-chatbot/1781281496570.jpg"
  'aircraft-maintenance-manual-rag-chatbot/5.jpg' = "$base/projects/aircraft-maintenance-manual-rag-chatbot/1781281496867.jpg"

  'turbofan-engine-digital-design-dmu-visualization/1.png'  = "$base/aeronautical/Turbofan%20Website/Screenshot%202026-06-15%20223212.png"
  'turbofan-engine-digital-design-dmu-visualization/2.png'  = "$base/aeronautical/Turbofan%20Website/Screenshot%202026-06-15%20223319.png"
  'turbofan-engine-digital-design-dmu-visualization/3.png'  = "$base/aeronautical/Turbofan%20Website/Screenshot%202026-06-15%20223416.png"
  'turbofan-engine-digital-design-dmu-visualization/4.png'  = "$base/aeronautical/Turbofan%20Website/Screenshot%202026-06-15%20223453.png"
  'turbofan-engine-digital-design-dmu-visualization/5.png'  = "$base/aeronautical/Turbofan%20Website/Overview.png"
  'turbofan-engine-digital-design-dmu-visualization/6.png'  = "$base/aeronautical/Turbofan%20Website/Exploded%20View.png"
  'turbofan-engine-digital-design-dmu-visualization/7.jpeg' = "$base/aeronautical/Turbofan%20Website/Fan%20Blade%20Stresss%20Von%20Mires.jpeg"
}
$experienceImages = [ordered]@{
  'mro-exposure/1.jpg'             = "$base/skills/mro-exposure.jpg"
  'fundraising/1.jpg'              = "$base/skills/fundraising.jpg"
  'sip-project-presentation/1.jpg' = "$base/skills/sip-project-presentation.jpg"
}

$homeImages = [ordered]@{
  'portrait.jpg' = "$base/home/Professional%20.jpg"
}

# Airfoil simulator images (from the LinkedIn post, these links expire mid Nov 2026)
$projectImages['airfoil-simulator/1.jpg'] = 'https://media.licdn.com/dms/image/v2/D5622AQGlatOpYoqm7A/feedshare-shrink_800/B56Z8NxWPyJoAc-/0/1782642468065?e=1795046400&v=beta&t=2eyYEJfCW9nKU8KtOBUueb637rssPBadsrhm9ecwBr0'
$projectImages['airfoil-simulator/2.jpg'] = 'https://media.licdn.com/dms/image/v2/D5622AQHoObVv9HjcRw/feedshare-shrink_800/B56Z8NxWNlIgAc-/0/1782642467912?e=1795046400&v=beta&t=dRyJgWSc_QYzp0QFe0zD6Bl_27s25A0Kzt3whZZMmhg'
$projectImages['airfoil-simulator/3.jpg'] = 'https://media.licdn.com/dms/image/v2/D5622AQHFO0ssm8unfQ/feedshare-shrink_480/B56Z8NxWLaLAAg-/0/1782642467805?e=1795046400&v=beta&t=lt-F9_7h8tkF4oLHS3bZdrqXRAx0_PMAKlZEsCAIIC4'

# Timeline logos (AHIS from your old portfolio, the rest from each organisation's own website)
$logoImages = [ordered]@{
  'ahis.jpg'   = "$base/certifications/bff86f_7366c25b5a8447948d0226d42fa53365-mv2-high.jpg"
  'mcd.svg'    = 'https://www.mcdonalds.com.my/images/common/logo.svg'
  'sp.png'     = 'https://www.sp.edu.sg/images/default-source/logos/logo.png'
  'safran.svg' = 'https://www.safran-group.com/themes/custom/safran_fo/public/images/logo.svg'
}

$certImages = [ordered]@{
  'gas-turbine-operation-and-maintenance/1.jpg' = "$base/certifications/666827c920e71571abfd6ee3_ad_4nxessyuaiienrde0u5zae9iuypzacbzwgqpcgyirpfb-r6iz6m-et5usym3hl1ctxc9qftuqauj41ljyaydz9x54b6qzka-9i-30dt8toja7d3dneyyvwhptcqb8a2dnqzqbvn0zxd2lvk.jpg"
  'certificate-of-academic-excellence/1.jpg'    = "$base/certifications/bff86f_7366c25b5a8447948d0226d42fa53365-mv2-high.jpg"
}

$failed = 0
function Get-Images($map, $folder) {
  foreach ($entry in $map.GetEnumerator()) {
    $dest = Join-Path $folder ($entry.Key -replace '/', '\')
    if (Test-Path $dest) { continue }
    New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
    try {
      Invoke-WebRequest -Uri $entry.Value -OutFile $dest -UseBasicParsing
      Write-Host "Saved   $folder\$($entry.Key)"
    } catch {
      Write-Warning "FAILED  $($entry.Key)  <-  $($entry.Value)"
      $script:failed++
    }
  }
}
Get-Images $projectImages 'public\projects'
Get-Images $experienceImages 'public\experience'
Get-Images $homeImages 'public\home'
Get-Images $logoImages 'public\home\logos'
Get-Images $certImages 'public\certifications'

Write-Host "Images checked. Failed: $failed"
