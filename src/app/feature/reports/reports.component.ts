import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, TableModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent implements OnInit {

  originalRentals: any[] = [];
  rentals: any[] = [];
  totalDebt: number = 0;

  filterDate: string = '';
  filterCarModel: string = '';

  ngOnInit(): void {
    //data/-mocks
    this.originalRentals = [
      {
        date: '30/09/2024',
        model: 'UNO',
        km: '50.000',
        client: 'Jorge Amado Santos',
        phone: '(99) 98109-2912',
        returnDate: '30/09/2024',
        paid: true,
        value: 250.0,
      },
      {
        date: '30/09/2024',
        model: 'PALIO',
        km: '80.000',
        client: 'Jorge Amado Santos',
        phone: '(99) 98109-2912',
        returnDate: '30/09/2024',
        paid: false,
        value: 200.0,
      },
      {
        date: '05/10/2024',
        model: 'GOL',
        km: '110.000',
        client: 'Ana C. Paiva',
        phone: '(99) 98109-2912',
        returnDate: '05/10/2024',
        paid: true,
        value: 250.0,
      },
      {
        date: '08/10/2024',
        model: 'SIENA',
        km: '200.000',
        client: 'Pedro Lemos',
        phone: '(99) 98109-2912',
        returnDate: '08/10/2024',
        paid: false,
        value: 300.0,
      },
      {
        date: '10/10/2024',
        model: 'CELTA',
        km: '86.000',
        client: 'Maria Eduarda',
        phone: '(99) 98109-2912',
        returnDate: '10/10/2024',
        paid: true,
        value: 200.0,
      },
    ];

    this.rentals = [...this.originalRentals];
    this.calculateTotalDebt();
  }

  applyFilter(): void {
    let filteredRentals = [...this.originalRentals];

    if (this.filterDate) {
      filteredRentals = filteredRentals.filter(rental => rental.date === this.filterDate);
    }

    if (this.filterCarModel) {
      filteredRentals = filteredRentals.filter(rental => rental.model === this.filterCarModel);
    }

    this.rentals = filteredRentals;
    this.calculateTotalDebt();
  }

  calculateTotalDebt(): void {
    this.totalDebt = this.rentals
      .filter((rental) => !rental.paid)
      .reduce((sum, rental) => sum + rental.value, 0);
  }
}