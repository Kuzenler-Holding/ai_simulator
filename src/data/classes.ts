import type { CharacterClass, CharacterClassId } from '../types/game';

export const CLASSES: CharacterClass[] = [
  {
    id: 'white_collar',
    name: 'Beyaz Yaka',
    nick: 'Plaza Savaşçısı',
    pitch: 'Maaşın yatıyor, yemek kartın dolu, takvimin toplantı. Tek sorun: müdürün hafta sonu bir AI podcast\'i dinlemiş.',
    strengths: ['Her çeyrek düzenli maaş', 'Hazır LinkedIn çevresi'],
    risks: ['Optimizasyon Radarı 100 olursa kovulursun', 'Mesai yüzünden çeyrekte sadece 3 zaman'],
    difficulty: 'Kolay',
    start: { cash: 2400, sanity: 70, authenticity: 65, aiSkill: 15, hype: 20 },
    salary: 2700,
    expenses: 2350,
    time: 3,
  },
  {
    id: 'student',
    name: 'Üniversite Öğrencisi',
    nick: 'Ebedi Junior',
    pitch: 'Final haftasının ortasında insanlık tarihinin en büyük kopya makinesi çıktı. 2024\'te mezun olunca aynı makine ilanına başvuracak.',
    strengths: ['AI yetkinliğini en hızlı sen kaparsın', 'Mezuniyete kadar burs ve aile desteği'],
    risks: ['2024 Q2\'de mezun olursun, burs kesilir', 'Hocalar uyanır, dedektörler uyanmaz'],
    difficulty: 'Orta',
    start: { cash: 750, sanity: 75, authenticity: 60, aiSkill: 25, hype: 15 },
    salary: 620,
    expenses: 520,
    time: 4,
  },
  {
    id: 'neet',
    name: 'Ev Genci',
    nick: 'Gece Kuşu',
    pitch: 'Maaş yok, mesai yok, sabah yok. Odan üç metrekare ama internetin tamamı senin. Annen kapıyı çalmadan giriyor.',
    strengths: ['Çeyrekte 5 zaman, kimsede bu kadarı yok', 'Trendi herkesten önce koklarsın'],
    risks: ['Sıfır maaş, çok az nakit', '3 çeyrek para getirmezsen aile ültimatomu'],
    difficulty: 'Zor',
    start: { cash: 520, sanity: 65, authenticity: 55, aiSkill: 20, hype: 25 },
    salary: 0,
    expenses: 260,
    time: 5,
  },
];

export const classById = (id: CharacterClassId) => CLASSES.find((c) => c.id === id)!;
