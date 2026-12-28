import type { Hustle } from '../types/game';

export const HUSTLES: Hustle[] = [
  {
    id: 'homework_bureau', name: 'Kampüs Ödev Bürosu',
    description: 'Sayfası 5 dolardan ödev. Yazan sen değilsin, okuyan da hoca değil. Kusursuz ekosistem.',
    unlockYear: 2022, unlockQuarter: 4, peakQuarters: 2, setupCost: 0, monthlyUpkeep: 0,
    baseIncome: 380, slopPenaltyRate: 0.35, sanityDrainPerQuarter: 3, authenticityRisk: 26,
  },
  {
    id: 'kdp_kids', name: 'Amazon KDP AI Çocuk Kitabı',
    description: '"Minik Sincap Paylaşmayı Öğreniyor." Sincabın üç kulağı var ama çocuklar bunu da öğrensin.',
    unlockYear: 2022, unlockQuarter: 4, peakQuarters: 2, setupCost: 150, monthlyUpkeep: 10,
    baseIncome: 560, slopPenaltyRate: 0.3, sanityDrainPerQuarter: 3, authenticityRisk: 14,
  },
  {
    id: 'prompt_ebook', name: 'Gizli Prompt E-Kitabı',
    description: '"Kimsenin bilmediği 50 prompt" PDF\'i. Kimse bilmiyor çünkü 34\'ü aynı cümle.',
    unlockYear: 2023, unlockQuarter: 1, peakQuarters: 2, setupCost: 60, monthlyUpkeep: 0,
    baseIncome: 640, slopPenaltyRate: 0.4, sanityDrainPerQuarter: 2, authenticityRisk: 24,
  },
  {
    id: 'shorts_channel', name: 'YouTube Shorts Hikâye Kanalı',
    description: 'Altta Subway Surfers, üstte robot sesle "Kaynanam düğünümde bunu yaptı". Sanat.',
    unlockYear: 2023, unlockQuarter: 2, peakQuarters: 3, setupCost: 120, monthlyUpkeep: 20,
    baseIncome: 760, slopPenaltyRate: 0.22, sanityDrainPerQuarter: 6, authenticityRisk: 14,
  },
  {
    id: 'ai_wrapper', name: 'AI Wrapper Startup',
    description: 'ChatGPT\'nin önüne bir logo koydun, arkasına bir yatırımcı arıyorsun. Hendeğin yok ama sunumunda hendek slaytı var.',
    unlockYear: 2023, unlockQuarter: 2, peakQuarters: 2, setupCost: 900, monthlyUpkeep: 90,
    baseIncome: 2100, slopPenaltyRate: 0.35, sanityDrainPerQuarter: 8, authenticityRisk: 10,
    requirements: { aiSkill: 35 },
  },
  {
    id: 'ai_influencer', name: 'AI Influencer Hesabı',
    description: 'Adı Defne, 24 yaşında, Bodrum\'da yaşıyor ve hiç var olmadı. Yine de senden çok reklam alıyor.',
    unlockYear: 2024, unlockQuarter: 1, peakQuarters: 3, setupCost: 350, monthlyUpkeep: 40,
    baseIncome: 1250, slopPenaltyRate: 0.25, sanityDrainPerQuarter: 6, authenticityRisk: 24,
    requirements: { hype: 25 },
  },
  {
    id: 'suno_album', name: 'AI Arabesk Albümü',
    description: '"Sunucum Çöktü Sen Gibi" listelere girdi. Bağlama solosunu çalan yok, telif isteyen çok.',
    unlockYear: 2024, unlockQuarter: 2, peakQuarters: 2, setupCost: 80, monthlyUpkeep: 10,
    baseIncome: 820, slopPenaltyRate: 0.35, sanityDrainPerQuarter: 2, authenticityRisk: 16,
  },
  {
    id: 'automation_agency', name: 'AI Otomasyon Ajansı',
    description: 'Bir diş kliniğine WhatsApp botu kuruyorsun. Bot, kanal tedavisine %40 indirim yapmaya başlıyor.',
    unlockYear: 2025, unlockQuarter: 1, peakQuarters: 4, setupCost: 500, monthlyUpkeep: 60,
    baseIncome: 1800, slopPenaltyRate: 0.2, sanityDrainPerQuarter: 9, authenticityRisk: 8,
    requirements: { aiSkill: 40 },
  },
  {
    id: 'vibe_saas', name: 'Vibe Coding Micro-SaaS',
    description: 'Hafta sonunda yaptın, pazartesi yayınladın. Veritabanı herkese açık ama arayüzde gölge çok güzel.',
    unlockYear: 2025, unlockQuarter: 1, peakQuarters: 3, setupCost: 300, monthlyUpkeep: 70,
    baseIncome: 1650, slopPenaltyRate: 0.28, sanityDrainPerQuarter: 8, authenticityRisk: 13,
    requirements: { aiSkill: 30 },
  },
  {
    id: 'agent_sitter', name: 'Ajan Bakıcılığı Servisi',
    description: 'Esnafın masasına bir mini bilgisayar koyup içine ajan kuruyorsun. Gece 3\'te arıyorlar: "Kendi kendine mail atıyor."',
    unlockYear: 2026, unlockQuarter: 1, peakQuarters: 3, setupCost: 700, monthlyUpkeep: 80,
    baseIncome: 2500, slopPenaltyRate: 0.25, sanityDrainPerQuarter: 10, authenticityRisk: 9,
    requirements: { aiSkill: 45 },
  },
  {
    id: 'fruit_drama', name: 'Yapay Zekâ Meyve Dizisi',
    description: 'Çilek, Muz\'u Ananas ile aldatıyor. 43. bölüm. Reyting senin eski işinden yüksek.',
    unlockYear: 2026, unlockQuarter: 1, peakQuarters: 2, setupCost: 100, monthlyUpkeep: 40,
    baseIncome: 1350, slopPenaltyRate: 0.4, sanityDrainPerQuarter: 8, authenticityRisk: 18,
  },
  {
    id: 'human_workshop', name: '%100 El Yapımı Atölye',
    description: 'Seramik, el yazısı, canlı atölye, titreyen kamera. Kusurların artık bir satış argümanı.',
    unlockYear: 2026, unlockQuarter: 1, peakQuarters: 99, setupCost: 450, monthlyUpkeep: 60,
    baseIncome: 1100, slopPenaltyRate: 0, sanityDrainPerQuarter: -4, authenticityRisk: 0,
    requirements: { authenticity: 50 }, human: true,
  },
  {
    id: 'roach_reels', name: 'Konuşan Hamam Böceği Reels\'i',
    description: 'Mutfak tezgâhında dert yanan bir böcek. Milyonlarca izlenme. Annen artık seninle değil, böcekle konuşuyor.',
    unlockYear: 2026, unlockQuarter: 3, peakQuarters: 2, setupCost: 60, monthlyUpkeep: 40,
    baseIncome: 1500, slopPenaltyRate: 0.45, sanityDrainPerQuarter: 9, authenticityRisk: 14,
  },
];

export const hustleById = (id: string) => HUSTLES.find((h) => h.id === id)!;
