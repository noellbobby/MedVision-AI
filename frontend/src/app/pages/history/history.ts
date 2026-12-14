import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface HistoryRecord {
  id: string;
  timestamp: string;
  fileName: string;
  modality: 'Chest X-Ray' | 'Brain MRI';
  prediction: string;
  confidence: number;
}

@Component({
  selector: 'app-history',
  imports: [CommonModule, RouterLink],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History {
  selectedFilter: 'ALL' | 'Chest X-Ray' | 'Brain MRI' = 'ALL';

  records: HistoryRecord[] = [
    {
      id: 'MV-1042',
      timestamp: '14 Dec 2026, 11:45 AM',
      fileName: 'patient_cxr_089.jpeg',
      modality: 'Chest X-Ray',
      prediction: 'Pneumonia Detected',
      confidence: 92.4
    },
    {
      id: 'MV-1041',
      timestamp: '14 Dec 2026, 10:20 AM',
      fileName: 'normal_thorax_014.png',
      modality: 'Chest X-Ray',
      prediction: 'Normal',
      confidence: 96.1
    },
    {
      id: 'MV-1040',
      timestamp: '13 Dec 2026, 04:15 PM',
      fileName: 'flair_scan_203.png',
      modality: 'Brain MRI',
      prediction: 'No Tumour Region',
      confidence: 88.7
    }
  ];

  get filteredRecords(): HistoryRecord[] {
    if (this.selectedFilter === 'ALL') return this.records;
    return this.records.filter(r => r.modality === this.selectedFilter);
  }

  setFilter(filter: 'ALL' | 'Chest X-Ray' | 'Brain MRI'): void {
    this.selectedFilter = filter;
  }
}