import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'table[appTable]',
  template: '<ng-content />',
  styleUrl: './table.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'app-table',
  },
})
export class TableComponent {}
