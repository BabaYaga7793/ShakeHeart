# Installation de Sellbird pour Shake Heart (Windows / PowerShell)
# A lancer depuis le dossier ou vous voulez installer Sellbird, par exemple :
#   cd $HOME\machine-a-leads
#   powershell -ExecutionPolicy Bypass -File .\install-sellbird.ps1
#
# Ce script N'ACTIVE PAS l'autopilote et N'ENVOIE AUCUN e-mail.
# Il coupe meme les envois des le depart (sellbird sending pause).

$ErrorActionPreference = "Stop"
# Lance depuis le dossier du script (clic droit > Executer avec PowerShell)
Set-Location -Path $PSScriptRoot
function Fin($code) { Read-Host "`nAppuyez sur Entree pour fermer"; exit $code }
trap { Write-Host "`nErreur : $_" -ForegroundColor Red; Fin 1 }
# Version de Sellbird relue et verifiee (14/12/2026). Ne pas changer sans relecture.
$VersionVerifiee = "b9787e43dd06f75fb000b42aab8cd611fd93abb4"

function Etape($n, $texte) { Write-Host "`n=== Etape $n : $texte ===" -ForegroundColor Cyan }

Etape 1 "Verification des outils (Python 3.11+, Git, Claude Code)"
$manque = @()
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { $manque += "Git      -> winget install Git.Git" }
if (-not (Get-Command py -ErrorAction SilentlyContinue))  { $manque += "Python   -> winget install Python.Python.3.13" }
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) { $manque += "Claude Code -> https://code.claude.com (puis 'claude login')" }
if ($manque.Count -gt 0) {
    Write-Host "Il manque :" -ForegroundColor Yellow; $manque | ForEach-Object { Write-Host "  $_" }
    Write-Host "Installez-les, fermez/rouvrez PowerShell, puis relancez ce script."; Fin 1
}
$pyver = & py -3 -c "import sys; print('%d.%d' % sys.version_info[:2])"
if ([version]$pyver -lt [version]"3.11") { Write-Host "Python $pyver trop ancien (3.11+ requis) : winget install Python.Python.3.13"; Fin 1 }
Write-Host "OK : Git, Python $pyver et Claude Code sont presents."

Etape 2 "Telechargement de Sellbird (version verifiee)"
if (-not (Test-Path .\sellbird)) { git clone https://github.com/ethanplusai/sellbird.git }
Set-Location .\sellbird
git fetch --quiet origin
git checkout --quiet $VersionVerifiee
Write-Host "OK : Sellbird est dans $(Get-Location), version $($VersionVerifiee.Substring(0,7))."

Etape 3 "Environnement Python isole (.venv) et installation"
if (-not (Test-Path .\.venv)) { py -3 -m venv .venv }
& .\.venv\Scripts\python.exe -m pip install --quiet --upgrade pip
& .\.venv\Scripts\python.exe -m pip install -e .
$sellbird = ".\.venv\Scripts\sellbird.exe"
Write-Host "OK : Sellbird est installe (uniquement dans .venv, rien ailleurs sur le PC)."

Etape 4 "Securite : envois coupes"
& $sellbird sending pause
& $sellbird sending status

Etape 5 "Fichier des identifiants (.env)"
if (-not (Test-Path .\.env)) { Copy-Item .\.env.example .\.env }
Write-Host "Le fichier .env va s'ouvrir dans le Bloc-notes. Pour l'instant vous pouvez le fermer sans rien changer :"
Write-Host "la boite d'envoi (Gmail/Microsoft) et la cle Reoon se configurent plus tard, ensemble."
notepad .\.env

Etape 6 "Apprentissage de l'offre Shake Heart depuis www.shakeheart.fr"
Write-Host "Sellbird lit le site et propose une fiche produit + cibles (sellbird.local.yaml)."
& $sellbird train https://www.shakeheart.fr

Write-Host "`n=== Termine ===" -ForegroundColor Green
Write-Host "Aucun e-mail envoye. Envois en pause. Autopilote desactive (require_approval: true)."
Write-Host "Prochaine etape : ouvrez sellbird.local.yaml et relisez-le, puis lancez :"
Write-Host "  .\.venv\Scripts\sellbird.exe dashboard"
Fin 0
