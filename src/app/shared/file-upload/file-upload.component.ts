import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss'],
})
export class FileUploadComponent {
  isDragging = false;
  selectedFile: File | null = null;
  @Input() placeholder: string = 'Selecione ou arraste um arquivo';
  @Output() fileSelected = new EventEmitter<File>();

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
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  private handleFile(file: File): void {
    this.selectedFile = file;
    this.fileSelected.emit(file);
  }

  public removeFile(): void {
    this.selectedFile = null;
  }
}