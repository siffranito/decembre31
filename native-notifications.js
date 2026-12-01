import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const NOTIFICATION_IDS = [1400, 1900];

async function configureDailyReminders() {
  // The GitHub Pages website is unchanged; this code only runs in the Android app.
  if (!Capacitor.isNativePlatform()) return;

  try {
    await LocalNotifications.createChannel({
      id: 'daily-reminders',
      name: 'Rappels quotidiens',
      description: 'Rappels pour les exercices et le journal Décembre 31',
      importance: 4,
      visibility: 1,
      vibration: true
    });

    let permission = await LocalNotifications.checkPermissions();
    if (permission.display !== 'granted') {
      permission = await LocalNotifications.requestPermissions();
    }

    if (permission.display !== 'granted') {
      console.warn('Permission de notifications refusée par l’utilisateur.');
      return;
    }

    // Replace the previous reminders to avoid duplicates on every app launch.
    await LocalNotifications.cancel({
      notifications: NOTIFICATION_IDS.map(id => ({ id }))
    });

    await LocalNotifications.schedule({
      notifications: [
        {
          id: 1400,
          title: 'POMPES ! 💪',
          body: "C'est l'heure de tes trois exercices Décembre 31.",
          channelId: 'daily-reminders',
          schedule: {
            on: { hour: 14, minute: 0 },
            allowWhileIdle: true
          },
          extra: { screen: 'home', reminder: 'sport' }
        },
        {
          id: 1900,
          title: 'Raconte ta journée ✍️',
          body: 'Prends cinq minutes pour écrire ton compte rendu du jour.',
          channelId: 'daily-reminders',
          schedule: {
            on: { hour: 19, minute: 0 },
            allowWhileIdle: true
          },
          extra: { screen: 'journal', reminder: 'journal' }
        }
      ]
    });

    console.info('Rappels quotidiens programmés : 14 h et 19 h.');
  } catch (error) {
    console.error('Impossible de programmer les rappels locaux :', error);
  }
}

configureDailyReminders();
