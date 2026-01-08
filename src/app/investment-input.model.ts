export interface InvestmentType{
  initialInvestment: number,
  annualInvestment: number,
  expectedReturn: number,
  duration: number
}

export interface resultsType{
  year: number,
  interest: number,
  valueEndOfYear: number,
  annualInvestment: number,
  totalInterest: number,
  totalAmountInvested: number
}
