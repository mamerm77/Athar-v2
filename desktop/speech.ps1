# ATHAR desktop: offline speech recognition via Windows System.Speech (no cloud).
# Emits one JSON object per line on stdout: {type:'state'|'partial'|'final'|'error', ...}
$Lang='__LANG__'
$ErrorActionPreference='Stop'
[Console]::OutputEncoding=[System.Text.Encoding]::UTF8
function Emit($o){ [Console]::Out.WriteLine(($o | ConvertTo-Json -Compress)); [Console]::Out.Flush() }
try {
  Add-Type -AssemblyName System.Speech
  $installed=[System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers()
  if($installed.Count -eq 0){ Emit @{type='error';code='no_recognizer'}; exit 2 }
  $ri=$installed | Where-Object { $_.Culture.Name -eq $Lang } | Select-Object -First 1
  if(-not $ri){ $ri=$installed | Where-Object { $_.Culture.TwoLetterISOLanguageName -eq 'en' } | Select-Object -First 1 }
  if(-not $ri){ $ri=$installed[0] }
  $rec=New-Object System.Speech.Recognition.SpeechRecognitionEngine($ri)
  $ch=New-Object System.Speech.Recognition.Choices
  $phr=@('astaghfirullah','astaghfirullah al azeem','astaghfirullah wa atubu ilayh','assalamu alaikum','salam','hello','how many today','how many','start counting','start','tell me a joke','tell me a fact','party','celebrate','family','thank you','goodbye','bye','help','show mosques','mosques','my plan','plan','how are you','who are you','wave','yusuf','omar','layla','aisha','maryam','grandpa saleh','grandma amina')
  foreach($p in $phr){ [void]$ch.Add($p) }
  $gb=New-Object System.Speech.Recognition.GrammarBuilder($ch); $gb.Culture=$ri.Culture
  $g=New-Object System.Speech.Recognition.Grammar($gb); $g.Name='athar'; $g.Weight=1.0; $g.Priority=10
  $rec.LoadGrammar($g)
  try { $d=New-Object System.Speech.Recognition.DictationGrammar; $d.Name='dictation'; $d.Weight=0.4; $rec.LoadGrammar($d) } catch {}
  try { $rec.SetInputToDefaultAudioDevice() } catch { Emit @{type='error';code='no_microphone';message=$_.Exception.Message}; exit 3 }
  Register-ObjectEvent -InputObject $rec -EventName SpeechRecognized -SourceIdentifier rec | Out-Null
  Register-ObjectEvent -InputObject $rec -EventName SpeechHypothesized -SourceIdentifier hyp | Out-Null
  $rec.RecognizeAsync([System.Speech.Recognition.RecognizeMode]::Multiple)
  Emit @{type='state';state='listening';culture=$ri.Culture.Name}
  while($true){
    $e=Wait-Event -Timeout 1
    if($e){
      $r=$e.SourceEventArgs.Result
      if($e.SourceIdentifier -eq 'rec'){ if($r.Confidence -ge 0.3){ Emit @{type='final';text=$r.Text;confidence=$r.Confidence;grammar=$r.Grammar.Name} } }
      else { Emit @{type='partial';text=$r.Text} }
      Remove-Event -EventIdentifier $e.EventIdentifier
    }
  }
} catch { Emit @{type='error';code='exception';message=$_.Exception.Message}; exit 1 }
