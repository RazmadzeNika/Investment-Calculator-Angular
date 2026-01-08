import {Component, inject, input, Input} from '@angular/core';
import {CurrencyPipe} from "@angular/common";
import {InvestmentService} from "../investment.service";

@Component({
  selector: 'app-investment-results',
  standalone: true,
  imports: [
    CurrencyPipe
  ],
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css'
})
export class InvestmentResultsComponent {
  investmentService= inject(InvestmentService);

  // @Input({required:true}) results ?: {
  //   year: number,
  //   interest: number,
  //   valueEndOfYear: number,
  //   annualInvestment: number,
  //   totalInterest: number,
  //   totalAmountInvested: number
  // }[];
  // results= input()

  // year: year,
  // interest: interestEarnedInYear,
  // valueEndOfYear: investmentValue,
  // annualInvestment: annualInvestment,
  // totalInterest: totalInterest,
  // totalAmountInvested: initialInvestment + annualInvestment * year,
}
