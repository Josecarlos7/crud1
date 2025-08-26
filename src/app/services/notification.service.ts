import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CustomNotification } from '../custom-notification/custom-notification';

@Injectable({
  providedIn: 'root'
})
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {}
  showError(message: string, action: string = 'Close', duration: number = 3000){
    this.snackBar.open(message, action, {
      duration: duration,
      panelClass: ['error-snackbar']
    });
  }  
  showSuccess(message: string, action: string = 'Close', duration: number = 3000){
    this.snackBar.open(message, action, {
      duration: duration,
      panelClass: ['success-snackbar']
    });
  }  

  showCustomNotification(type:string, message:string) {
  this.snackBar.openFromComponent(CustomNotification, {
    duration: 5000,//5000 = 5seg
    horizontalPosition: 'right',
    verticalPosition: 'bottom',
    data: { // ¡Estos son los inputs!
      message: message,
      type: type,
      icon: 'check_circle'
    },
    panelClass: ['custom-notification'] // Clase global opcional
  });
}
}
