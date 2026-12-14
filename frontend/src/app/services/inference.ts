import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';

export interface PredictionResponse {
    modality: string;
    prediction: string;
    confidence: number;
    notes?: string;
    gradcam_base64?: string;
    gradcam_url?: string;
}

@Injectable({
    providedIn: 'root'
})
export class InferenceService {
    private http = inject(HttpClient);
    private readonly apiBaseUrl = 'http://localhost:8000';

    checkBackendHealth(): Observable<boolean> {
        return this.http.get(`${this.apiBaseUrl}/health`).pipe(
            map(() => true),
            catchError(() => of(false))
        );
    }

    analyzeScan(file: File, modality: 'xray' | 'mri'): Observable<PredictionResponse> {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('modality', modality);

        return this.http.post<PredictionResponse>(`${this.apiBaseUrl}/predict`, formData);
    }
}