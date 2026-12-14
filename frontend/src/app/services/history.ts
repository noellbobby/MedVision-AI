import { Injectable } from '@angular/core';

export interface HistoryRecord {
    id: string;
    timestamp: string;
    fileName: string;
    modality: 'Chest X-Ray' | 'Brain MRI';
    prediction: string;
    confidence: number;
    isDemo: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class HistoryService {
    private readonly storageKey = 'medvision_analysis_history_v1';

    private readonly defaultSampleRecords: HistoryRecord[] = [
        {
            id: 'MV-1042',
            timestamp: '14 Dec 2026, 11:45 AM',
            fileName: 'patient_cxr_089.jpeg',
            modality: 'Chest X-Ray',
            prediction: 'Pneumonia Detected',
            confidence: 92.4,
            isDemo: true
        },
        {
            id: 'MV-1041',
            timestamp: '14 Dec 2026, 10:20 AM',
            fileName: 'normal_thorax_014.png',
            modality: 'Chest X-Ray',
            prediction: 'Normal',
            confidence: 96.1,
            isDemo: true
        },
        {
            id: 'MV-1040',
            timestamp: '13 Dec 2026, 04:15 PM',
            fileName: 'flair_scan_203.png',
            modality: 'Brain MRI',
            prediction: 'No Tumour Region',
            confidence: 88.7,
            isDemo: true
        }
    ];

    getRecords(): HistoryRecord[] {
        const raw = localStorage.getItem(this.storageKey);
        if (!raw) {
            this.saveRecords(this.defaultSampleRecords);
            return [...this.defaultSampleRecords];
        }
        try {
            return JSON.parse(raw) as HistoryRecord[];
        } catch {
            return [...this.defaultSampleRecords];
        }
    }

    addRecord(entry: Omit<HistoryRecord, 'id' | 'timestamp'>): HistoryRecord {
        const records = this.getRecords();
        const nextNum = 1043 + records.length;
        const now = new Date();
        const formattedDate = now.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
        const formattedTime = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const newRecord: HistoryRecord = {
            ...entry,
            id: `MV-${nextNum}`,
            timestamp: `${formattedDate}, ${formattedTime}`
        };

        this.saveRecords([newRecord, ...records]);
        return newRecord;
    }

    clearRecords(): void {
        this.saveRecords([]);
    }

    resetSampleRecords(): void {
        this.saveRecords(this.defaultSampleRecords);
    }

    private saveRecords(records: HistoryRecord[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(records));
    }
}