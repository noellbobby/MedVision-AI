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

  exportCsv(): void {
    const rows = this.filteredRecords;
    if (rows.length === 0) return;

    const headers = ['Run ID', 'Timestamp', 'File Name', 'Modality', 'Prediction', 'Confidence (%)', 'Source'];
    const csvLines = [
      headers.join(','),
      ...rows.map(r =>
        [
          r.id,
          `"${r.timestamp}"`,
          `"${r.fileName}"`,
          `"${r.modality}"`,
          `"${r.prediction}"`,
          r.confidence.toFixed(1),
          r.isDemo ? 'Demo Fallback' : 'Live FastAPI'
        ].join(',')
      )
    ];

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `medvision-history-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}