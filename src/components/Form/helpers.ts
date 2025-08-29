import contraceptionsList from "../../assets/contraceptions.json";
import type { ITranslation } from "../../translations/type";
import { PREGNANCY_PROBABILITY } from "./constants";
import moment from "moment";

export const testFunction = () => true;

export type Result = {
  contraceptions: {
    probability: number;
    explanation: string;
  };
  intercourse: {
    cycleViability: number;
    probability: number;
    explanation: string;
    ovulationDay: string;
  };
  probability: number;
};
export const getProbability = (
  whenIntercourse: Date | null,
  hadContraception: string,
  contraceptions: string[],
  knowOvulation: string,
  whenOvulation: Date | null,
  whenPeriod: Date | null,
  menstruationLength: number | null,
  age: string,
  translation: ITranslation
) => {
  // contraceptions:
  const contraceptionResult = computeContraceptionProb(
    hadContraception,
    contraceptions,
    translation
  );

  const pregnancyProb = getPregnancyProbability(
    whenIntercourse,
    knowOvulation,
    whenOvulation,
    whenPeriod,
    menstruationLength,
    age,
    translation
  );

  const result: Result = {
    contraceptions: contraceptionResult,
    intercourse: pregnancyProb,
    probability: pregnancyProb.probability * contraceptionResult.probability,
  };

  return result;
};

// TODO: knowOvulation shouldn't be there at all
// TODO: make object with whenPeriod and Length that can be null
export const computeOvulationDay = (
  isOvulationKnown: string,
  whenOvulation: Date | null,
  whenPeriod: Date | null,
  menstruationLength: number | null
) => {
  if (isOvulationKnown === "yes" && whenOvulation) return whenOvulation;
  else {
    if (whenPeriod && menstruationLength) {
      const ovulationDay = new Date(whenPeriod);
      // ovulation is usually 14 days before the next period
      ovulationDay.setDate(whenPeriod.getDate() + (menstruationLength - 14));
      return ovulationDay;
    }
  }
  return null;
};

const formatExplanation = (
  contraceptions: {
    name: string;
    likelihood: number;
  }[],
  translation: ITranslation
) => {
  let result = translation.resultsDescription;
  contraceptions.forEach(({ name, likelihood }) => {
    result += `${name} ${translation.is} ${(1 - likelihood) * 100}%, `;
  });
  return result.slice(0, -2) + ".";
};

const computeContraceptionProb = (
  hadContraception: string,
  contraceptions: string[],
  translation: ITranslation
) => {
  if (hadContraception === "yes") {
    const contraceptionsUsed = contraceptionsList.filter((contr) => {
      return contraceptions.includes(contr.name);
    });
    const probabilityWithContraceptions = contraceptionsUsed.reduce(
      (probability, contr) => {
        return probability * contr.likelihood;
      },
      1
    );

    return {
      probability: probabilityWithContraceptions,
      explanation: formatExplanation(contraceptionsUsed, translation),
    };
  } else {
    return {
      probability: 1,
      explanation: translation.noContraceptions,
    };
  }
};

const getPregnancyProbability = (
  whenIntercourse: Date | null,
  knowOvulation: string,
  whenOvulation: Date | null,
  whenPeriod: Date | null,
  menstruationLength: number | null,
  age: string,
  translation: ITranslation
) => {
  const ovulationDay = computeOvulationDay(
    knowOvulation,
    whenOvulation,
    whenPeriod,
    menstruationLength
  );

  if (!ovulationDay || !whenIntercourse)
    return {
      cycleViability: -1,
      probability: 0,
      explanation: translation.notPregnant,
      ovulationDay: "",
    };

  const age_range = age === "younger" ? "(19–26)" : "(35-39)";
  const explanation = (date: string, probability: number) =>
    `${translation.accordingTo} ${translation.research} ${translation.obulationResultsDescription} ${age_range} ${date} ${translation.yourOvulation} ${translation.is} ${probability}%. `;

  const explanationNotIncluded = (date: string) =>
    `${translation.accordingTo} ${translation.research} ${translation.obulationResultsDescription} ${age_range} ${date} ${translation.lowEnough}`;

  // sex_date - ovulation_date
  const query = age === "younger" ? "younger" : "older";

  const daysBetweenSexAndOvulation =
    whenIntercourse.getDate() - ovulationDay.getDate();

  const result = {
    cycleViability: daysBetweenSexAndOvulation,
    probability: 0,
    explanation: "",
    ovulationDay: `${translation.ovulationDate} ${moment(ovulationDay).format(
      "DD/MM/YYYY"
    )}.`,
  };
  const relativeOvulationDay =
    daysBetweenSexAndOvulation < 0 ? translation.before : translation.after;
  const days =
    Math.abs(result.cycleViability) === 1 ? translation.day : translation.days;
  if (daysBetweenSexAndOvulation < -8) {
    result.explanation = explanationNotIncluded(translation.moreThan8);
    result.probability = 0.0001;
    return result;
  } else if (daysBetweenSexAndOvulation > 2) {
    result.explanation = explanationNotIncluded(translation.moreThan2);
    result.probability = 0.0001;
    return result;
  }
  result.probability = PREGNANCY_PROBABILITY.filter((prob) => {
    return daysBetweenSexAndOvulation === prob.cycleViability;
  })[0][query];
  const relative_date =
    daysBetweenSexAndOvulation === 0
      ? translation.onADay
      : `${Math.abs(
          daysBetweenSexAndOvulation
        )} ${days} ${relativeOvulationDay}`;
  result.explanation = explanation(relative_date, result.probability * 100);
  return result;
};
