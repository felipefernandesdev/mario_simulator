const player1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
}

const player2 = {
  NOME: "Luigi",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
}

const player3 = {
  NOME: "Peach",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 2,
  PONTOS: 0,
}

const player4 = {
  NOME: "Yoshi",
  VELOCIDADE: 2,
  MANOBRABILIDADE: 4,
  PODER: 3,
  PONTOS: 0,
}

async function rollDice () {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock () {
  let random = Math.random()
  let result

  switch (true) {
    case random < 0.33:
      result = "RETA"
      break;

    case random < 0.66:
      result = "CURVA"
      break;

    default:
      result = "CONFRONTO"
      break;
  }

  return result
}

async function logRollResult (characterName, block, diceResult, attribute) {
  console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}

async function playerRaceEngine (character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}`);

    //sortear bloco
    let block = await getRandomBlock()
    console.log(`Bloco: ${block}`);

    //rolar dados
    let diceResult1 = await rollDice()
    let diceResult2 = await rollDice()

    //teste de habilidade
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "RETA") {
      totalTestSkill1 = character1.VELOCIDADE + diceResult1
      totalTestSkill2 = character2.VELOCIDADE + diceResult2

      await logRollResult(character1.NOME, block, diceResult1, character1.VELOCIDADE)
      await logRollResult(character2.NOME, block, diceResult2, character2.VELOCIDADE)
    }

    if (block === "CURVA") {
      totalTestSkill1 = character1.MANOBRABILIDADE + diceResult1
      totalTestSkill2 = character2.MANOBRABILIDADE + diceResult2

      await logRollResult(character1.NOME, block, diceResult1, character1.MANOBRABILIDADE)
      await logRollResult(character2.NOME, block, diceResult2, character2.MANOBRABILIDADE)

    }

    if (block === "CONFRONTO") {
      var powerResult1 = character1.PODER + diceResult1
      var powerResult2 = character2.PODER + diceResult2


      await logRollResult(character1.NOME, block, diceResult1, character1.PODER)
      await logRollResult(character2.NOME, block, diceResult2, character2.PODER)

      console.log(`${character1.NOME} confrontou com ${character2.NOME} 🥊`)

      character2.PONTOS -= powerResult1 > powerResult2 && character2.PONTOS > 0 ? 1 : 0;
      character1.PONTOS -= powerResult2 > powerResult1 && character1.PONTOS > 0 ? 1 : 0;


      console.log(powerResult1 === powerResult2 ? `🤝 Empate no confronto! Ninguém perde pontos.` : '');
    }


    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`✅ ${character1.NOME} marcou um ponto!`);
      character1.PONTOS++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`✅ ${character2.NOME} marcou um ponto!`);
      character2.PONTOS++;
    }

    console.log('----------------------------------------------------------')

    console.log(`${character1.NOME} tem ${character1.PONTOS} pontos.`);
    console.log(`${character2.NOME} tem ${character2.PONTOS} pontos.\n`);
  }
}


async function declareWinner (character1, character2) {

  console.log(`🏁 Fim da corrida! 🏁`);
  console.log(`${character1.NOME} tem ${character1.PONTOS} pontos.`);
  console.log(`${character2.NOME} tem ${character2.PONTOS} pontos.`);

  if (character1.PONTOS > character2.PONTOS) {
    console.log(`🎉 ${character1.NOME} é o vencedor! 🎉`);
  } else if (character2.PONTOS > character1.PONTOS) {
    console.log(`🎉 ${character2.NOME} é o vencedor! 🎉`);
  } else {
    console.log(`🤝 A corrida terminou empatada! 🤝`);
  }
}

(async function main () {
  console.log(`🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} iniciando agora...\n`)
  await playerRaceEngine(player1, player2)
  await declareWinner(player1, player2)
})()
