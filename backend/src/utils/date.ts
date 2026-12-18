
export const isValidScheduleDate = (date: string): boolean => {
  const scheduledDate = new Date(date);

  if (isNaN(scheduledDate.getTime())) {
    return false;
  }

  return scheduledDate.getTime() > Date.now();
};
