export const dateFormater = (d) => {
  const date = d ? new Date(d) : new Date();

  return {
    dateAndTime: date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeZone: "Asia/Kolkata",
      timeStyle: "short",
    }),
  };
};
