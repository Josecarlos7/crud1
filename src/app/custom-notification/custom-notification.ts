import { Component, Inject, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';

@Component({
  selector: 'app-custom-notification',
  imports: [MatIconModule, MatButtonModule], // ¡Agrégalos aquí!
  templateUrl: './custom-notification.html',
  styleUrl: './custom-notification.css'
})
export class CustomNotification {
  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: {
      message: string,
      type: 'success' | 'error',
      icon: string
    },
    public snackBarRef: MatSnackBarRef<CustomNotification>
  ) {}

  close() {
    this.snackBarRef.dismiss();
  }
}
