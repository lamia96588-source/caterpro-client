const number = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 });

export const formatBdt = (amount: number) => `BDT ${number.format(amount)}`;
