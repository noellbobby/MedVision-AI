import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AnalysisResult {
  modality: string;
  prediction: string;
  confidence: number;
  notes: string;
  heatmapReady: boolean;
}

@Component({
  selector: 'app-analyze',
  imports: [CommonModule],
  templateUrl: './analyze.html',
  styleUrl: './analyze.css'
})
export class Analyze {
  selectedModality: 'xray' | 'mri' = 'xray';
  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;
  errorMessage: string | null = null;
  isDragging = false;
  isAnalyzing = false;
  result: AnalysisResult | null = null;

  selectModality(modality: 'xray' | 'mri'): void {
    this.selectedModality = modality;
    this.result = null;
    this.errorMessage = null;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      this.handleFile(file);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.handleFile(file);
    }
  }

  private handleFile(file: File): void {
    this.errorMessage = null;
    this.result = null;

    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      this.errorMessage = 'Unsupported format. Please upload a PNG or JPG/JPEG medical scan.';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      this.errorMessage = 'File exceeds 10 MB limit. Please choose a smaller image.';
      return;
    }

    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreviewUrl = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  clearImage(): void {
    this.selectedFile = null;
    this.imagePreviewUrl = null;
    this.result = null;
    this.errorMessage = null;
  }

  runAnalysis(): void {
    if (!this.selectedFile || this.isAnalyzing) return;

    this.isAnalyzing = true;
    this.result = null;

    // Placeholder inference simulation (will connect to FastAPI /predict endpoint)
    setTimeout(() => {
      this.isAnalyzing = false;
      if (this.selectedModality === 'xray') {
        this.result = {
          modality: 'Chest X-Ray (Stage 1 CNN)',
          prediction: 'Pneumonia Detected (Simulated)',
          confidence: 92.4,
          notes: 'Elevated opacity patterns highlighted in lower pulmonary lobes. Awaiting live FastAPI Grad-CAM overlay.',
          heatmapReady: true
        };
      } else {
        this.result = {
          modality: 'Brain MRI (Stage 2 U-Net)',
          prediction: 'No Tumour Region Segmented (Simulated)',
          confidence: 88.7,
          notes: 'Stage 2 segmentation pipeline placeholder. Connect backend endpoint to render segmentation mask.',
          heatmapReady: false
        };
      }
    }, 1200);
  }
}