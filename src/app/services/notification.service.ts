import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
    show(message: string, type: 'info' | 'success' | 'error' = 'info') {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
      position: fixed;
      top: 20px; right: 20px;
      background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
    `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
}
