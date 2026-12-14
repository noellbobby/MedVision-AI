import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HistoryService, HistoryRecord } from '../../services/history';

@Component({
  selector: 'app-history',
  imports: [CommonModule, RouterLink],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History implements OnInit {
  private historyService = inject(HistoryService);

  selectedFilter: 'ALL' | 'Chest X-Ray' | 'Brain MRI' = 'ALL';
  records: HistoryRecord[] = [];

  ngOnInit(): void {
    this.records = this.historyService.getRecords();
  }

  get filteredRecords(): HistoryRecord[] {
    if (this.selectedFilter === 'ALL') return this.records;
    return this.records.filter(r => r.modality === this.selectedFilter);
  }

  setFilter(filter: 'ALL' | 'Chest X-Ray' | 'Brain MRI'): void {
    this.selectedFilter = filter;
  }

  clearHistory(): void {
    this.historyService.clearRecords();
    this.records = [];
  }

  restoreSamples(): void {
    this.historyService.resetSampleRecords();
    this.records = this.historyService.getRecords();
  }
}