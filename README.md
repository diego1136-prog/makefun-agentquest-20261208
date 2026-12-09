# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/diego1136-prog/makefun-agentquest-20261208/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/diego1136-prog/makefun-agentquest-20261208/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

A proposta faz o check-in diário abrir diretamente a próxima ação pendente de uma missão em andamento que já conta para um badge. Retomar de onde parou dá ao jogador um motivo para voltar no dia seguinte e ajuda a concluir mais missões que rendem badges.

## Execução

Com Node.js 24, execute `node main.ts`. O destino padrão é `/output/entry.txt`. Defina `MAKEFUN_OUTPUT_DIR` para gravar `entry.txt` em outro diretório.

## Testes no Windows

No PowerShell, na pasta do projeto, execute o bloco abaixo com Node.js 24. Para Node.js 22.13.1, use `node --experimental-strip-types main.ts` na linha de execução.

```powershell
$expected = 'When a player has an active quest that counts toward a badge, open its next pending action at daily check-in so they can pick up tomorrow and earn the badge by finishing the quest.'
$testRoot = Join-Path (Get-Location) ('entry-test-' + [guid]::NewGuid().ToString('N'))
$previousOutputDir = $env:MAKEFUN_OUTPUT_DIR
$utf8 = [System.Text.UTF8Encoding]::new($false, $true)

try {
    $results = foreach ($run in 'run-1', 'run-2') {
        $env:MAKEFUN_OUTPUT_DIR = Join-Path $testRoot $run
        node main.ts
        if ($LASTEXITCODE -ne 0) { throw "Falha na execução de $run" }

        $file = Join-Path $env:MAKEFUN_OUTPUT_DIR 'entry.txt'
        $entry = $utf8.GetString([System.IO.File]::ReadAllBytes($file))
        if (-not [string]::Equals($entry, $expected, [StringComparison]::Ordinal) -or
            $entry -match '[\r\n]' -or $entry.Length -gt 240) {
            throw "Conteúdo inválido em $file"
        }

        [pscustomobject]@{
            Arquivo = $file
            Caracteres = $entry.Length
            SHA256 = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
        }
    }
    if ($results[0].SHA256 -ne $results[1].SHA256) { throw 'Hashes diferentes' }
    $results | Format-List
} finally {
    $env:MAKEFUN_OUTPUT_DIR = $previousOutputDir
}
```

As duas execuções devem gravar a frase aprovada em UTF-8, com 180 caracteres em uma linha sem quebra final, e produzir hashes SHA-256 idênticos.
