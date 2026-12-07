/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FinalEvaluation, MissionScoreBreakdown, UserGameState } from '../types/game';
import { MISSIONS_DATA } from '../data/missionsData';

export const TOTAL_TASKS_COUNT = 20;
export const MAX_POSSIBLE_SCORE = 200; // 20 tasks * 10 points

export const calculateTotalScore = (taskScores: Record<string, number>): number => {
  return Object.values(taskScores).reduce((acc, score) => acc + (score || 0), 0);
};

export const calculateCompletedTasksCount = (taskCompleted: Record<string, boolean>): number => {
  return Object.values(taskCompleted).filter(Boolean).length;
};

export const calculateProgressPercentage = (taskCompleted: Record<string, boolean>): number => {
  const completed = calculateCompletedTasksCount(taskCompleted);
  return Math.round((completed / TOTAL_TASKS_COUNT) * 100);
};

export const evaluateGameResults = (state: UserGameState): FinalEvaluation => {
  const totalScore = calculateTotalScore(state.taskScores);
  const percentage = Math.round((totalScore / MAX_POSSIBLE_SCORE) * 100);

  // Exact rank boundaries without overlap (Prompt section 8):
  // 90–100%: Mesterdetektív
  // 75–89%: Tapasztalt nyomozó
  // 50–74%: Feltörekvő detektív
  // 0–49%: Detektívtanonc
  let rankTitle = 'Detektívtanonc';
  let rankBadge = '📚';
  let rankDescription = 'Még csak most kezded a nyomozást a szénhidrogének világában. Az alkánok alapjai még gyakorlást igényelnek, de jó úton haladsz!';

  if (percentage >= 90) {
    rankTitle = 'Mesterdetektív';
    rankBadge = '🏆';
    rankDescription = 'Rendkívüli szerves kémiai és logikai készségek! Hibátlanul azonosítottad a molekulák szerkezetét és fizikai-kémiai összefüggéseit.';
  } else if (percentage >= 75) {
    rankTitle = 'Tapasztalt nyomozó';
    rankBadge = '🔍';
    rankDescription = 'Kiváló detektívmunka! Stabil elméleti tudással és jó logikával oldottad meg a laboratóriumi rejtély túlnyomó részét.';
  } else if (percentage >= 50) {
    rankTitle = 'Feltörekvő detektív';
    rankBadge = '🔎';
    rankDescription = 'Szép eredmény! Az alapvető fogalmakat érted, de néhány finomabb szerkezeti vagy reakciókémiai részletben még érdemes elmélyülnöd.';
  }

  // Mission breakdown
  const missionsBreakdown: MissionScoreBreakdown[] = MISSIONS_DATA.map((mission) => {
    let missionScore = 0;
    const maxScore = mission.tasks.length * 10; // 40 points

    mission.tasks.forEach((task) => {
      missionScore += state.taskScores[task.id] || 0;
    });

    const mPercentage = Math.round((missionScore / maxScore) * 100);
    const needsImprovement = mPercentage < 50;

    let topicAdvice = '';
    switch (mission.id) {
      case 1:
        topicAdvice = needsImprovement
          ? 'Gyakorold az alkánok CₙH₂ₙ₊₂ általános képletét és a leghosszabb szénlánc kiválasztásának IUPAC szabályait!'
          : 'Biztosan ismered az első 10 alkán nevét, összegképletét és a homológsor logikáját.';
        break;
      case 2:
        topicAdvice = needsImprovement
          ? 'Ismételd át a konstitúciós izomériát, és a szénatomok rendűségét (primer, szekunder, tercier, kvaterner) a pentán izomerei példáján!'
          : 'Kiválóan felismered a láncizomereket és a kvaterner szénatomot a neopentánban.';
        break;
      case 3:
        topicAdvice = needsImprovement
          ? 'Figyelj a London-féle diszperziós kölcsönhatásokra: a gömbszerűbb alak kisebb érintkezési felületet és alacsonyabb forráspontot eredményez!'
          : 'Mesterien értelmezed az érintkezési felület és a forráspont közötti szoros összefüggést.';
        break;
      case 4:
        topicAdvice = needsImprovement
          ? 'Gyakorold az égési egyenletek sztöchiometriai rendezését és az alkánok jellegzetes reakcióegyenleteit!'
          : 'Kiválóan érted a tökéletes égés és a fény hatására lezajló klórozási szubsztitúció szabályait.';
        break;
      case 5:
        topicAdvice = needsImprovement
          ? 'Nézd át a kőolaj frakcionált desztillációjának forráspont-sorrendjét és a háztartási/ipari szénhidrogének jelentőségét!'
          : 'Nagyszerűen összekapcsolod a laboratóriumi kémiai ismereteket a mindennapi és ipari alkalmazásokkal.';
        break;
    }

    return {
      missionId: mission.id,
      title: mission.title,
      score: missionScore,
      maxScore,
      percentage: mPercentage,
      needsImprovement,
      topicAdvice,
    };
  });

  // Strengths and areas to improve
  const strengths: string[] = [];
  const areasToImprove: string[] = [];
  const pedagogicalAdvice: string[] = [];

  missionsBreakdown.forEach((mb) => {
    if (mb.percentage >= 75) {
      strengths.push(`${mb.title.split('–')[1]?.trim() || mb.title} (${mb.score}/${mb.maxScore} pont, ${mb.percentage}%)`);
    } else if (mb.needsImprovement) {
      areasToImprove.push(`${mb.title.split('–')[1]?.trim() || mb.title} (${mb.score}/${mb.maxScore} pont, ${mb.percentage}%)`);
      pedagogicalAdvice.push(mb.topicAdvice);
    }
  });

  if (strengths.length === 0) {
    strengths.push('Kitartás és a nyomozás végigvitele mind az 5 küldetésen keresztül.');
  }

  if (areasToImprove.length === 0) {
    areasToImprove.push('Nem találtunk gyenge pontot! Minden témakörben magabiztosan, kiemelkedő pontszámmal teljesítettél.');
    pedagogicalAdvice.push('Ügyes voltál, csak így tovább!');
  }

  let motivationalMessage = 'Ügyes voltál, csak így tovább! Gratulálunk a detektívmunka sikeres befejezéséhez!';
  if (percentage >= 90) {
    motivationalMessage = 'Ügyes voltál, csak így tovább! Lenyűgöző mestermunka: hibátlanul átlátod az alkánok szerkezeti és reakcióösszefüggéseit.';
  } else if (percentage < 50) {
    motivationalMessage = 'Ügyes voltál, csak így tovább! A szerves kémia alapos átismétlésével a következő próbálkozás még sikeresebb lesz.';
  }

  const finishedDate = new Date().toLocaleDateString('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    nickname: state.nickname,
    totalScore,
    maxScore: MAX_POSSIBLE_SCORE,
    percentage,
    rankTitle,
    rankBadge,
    rankDescription,
    missionsBreakdown,
    strengths,
    areasToImprove,
    pedagogicalAdvice,
    motivationalMessage,
    finishedDate,
  };
};
