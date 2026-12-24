const scores = [7, 9.5, 4, 8, 6.5];

const getAverageScore = (scores) => {
  return {
    averageScore:
      scores.length > 0
        ? Number(
            (
              scores.reduce((total, score) => total + score, 0) / scores.length
            ).toFixed(1),
          )
        : 0,
    numberOfPassStudent: scores.filter((score) => score >= 5).length,
  };
};
