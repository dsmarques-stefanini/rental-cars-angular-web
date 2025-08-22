import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { SideMenuComponent } from '../template/side-menu/side-menu.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SideMenuComponent
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent implements OnInit {

  items: MenuItem[] = [];

  constructor() {}

  ngOnInit(): void {
    this.items = [
      {
        label: 'Aluguéis',
        icon: 'pi pi-car',
        routerLink: '/alugueis'
      },
      {
        label: 'Relatórios',
        icon: 'pi pi-file-o',
        routerLink: '/relatorios'
      }
    ];
  }
}