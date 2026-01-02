import React, { useState, useEffect, useCallback } from 'react';

// ============================================
// ICON COMPONENT - High Quality SVG Icons
// ============================================

const icons = {
  ship: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#5B9BD5" d="M8 44 L32 52 L56 44 L52 36 L12 36 Z"/>
      <path fill="#4472C4" d="M16 36 L16 24 L48 24 L48 36"/>
      <rect fill="#C55A11" x="28" y="8" width="8" height="16"/>
      <path fill="#FFF" d="M36 12 L50 20 L36 20 Z"/>
      <circle fill="#FFD966" cx="24" cy="30" r="3"/>
      <circle fill="#FFD966" cx="40" cy="30" r="3"/>
    </svg>
  ),
  fish: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#5B9BD5" cx="28" cy="32" rx="20" ry="14"/>
      <path fill="#5B9BD5" d="M48 32 L60 20 L60 44 Z"/>
      <circle fill="#1F4E79" cx="18" cy="28" r="4"/>
      <circle fill="#FFF" cx="17" cy="27" r="1.5"/>
      <path fill="#4472C4" d="M24 24 Q32 32 24 40" strokeWidth="2" stroke="#4472C4" fill="none"/>
    </svg>
  ),
  shoe: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#4472C4" d="M8 40 Q8 32 20 30 L44 30 Q56 30 56 40 L56 48 L8 48 Z"/>
      <path fill="#2F5496" d="M8 44 L56 44 L56 48 L8 48 Z"/>
      <ellipse fill="#FFF" cx="20" cy="38" rx="4" ry="2"/>
      <ellipse fill="#FFF" cx="32" cy="38" rx="4" ry="2"/>
    </svg>
  ),
  shop: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <rect fill="#70AD47" x="12" y="24" width="40" height="32"/>
      <path fill="#C55A11" d="M8 24 L32 8 L56 24 Z"/>
      <rect fill="#5B9BD5" x="24" y="36" width="16" height="20"/>
      <rect fill="#FFD966" x="16" y="28" width="8" height="8"/>
      <rect fill="#FFD966" x="40" y="28" width="8" height="8"/>
    </svg>
  ),
  she: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#FFE0BD" cx="32" cy="20" r="12"/>
      <path fill="#8B4513" d="M20 16 Q20 4 32 4 Q44 4 44 16 Q44 12 32 14 Q20 12 20 16"/>
      <path fill="#ED7D31" d="M20 32 L32 56 L44 32 Q44 24 32 28 Q20 24 20 32"/>
      <circle fill="#1F4E79" cx="28" cy="18" r="2"/>
      <circle fill="#1F4E79" cx="36" cy="18" r="2"/>
      <path fill="#E06666" d="M29 24 Q32 26 35 24" strokeWidth="1" stroke="#E06666"/>
    </svg>
  ),
  shirt: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#5B9BD5" d="M20 12 L12 20 L12 28 L20 24 L20 56 L44 56 L44 24 L52 28 L52 20 L44 12 Q40 16 32 16 Q24 16 20 12"/>
      <path fill="#4472C4" d="M24 12 Q28 20 32 20 Q36 20 40 12"/>
      <rect fill="#FFF" x="28" y="24" width="8" height="4" rx="1"/>
      <rect fill="#FFF" x="28" y="32" width="8" height="4" rx="1"/>
    </svg>
  ),
  sheep: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#F5F5F5" cx="32" cy="36" rx="20" ry="16"/>
      <circle fill="#F5F5F5" cx="20" cy="28" r="8"/>
      <circle fill="#F5F5F5" cx="44" cy="28" r="8"/>
      <circle fill="#F5F5F5" cx="32" cy="24" r="10"/>
      <ellipse fill="#2D2D2D" cx="24" cy="20" r="6" ry="8"/>
      <circle fill="#1F4E79" cx="22" cy="18" r="2"/>
      <circle fill="#1F4E79" cx="26" cy="18" r="2"/>
      <rect fill="#8B4513" x="20" y="48" width="4" height="12"/>
      <rect fill="#8B4513" x="40" y="48" width="4" height="12"/>
    </svg>
  ),
  dish: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#E0E0E0" cx="32" cy="44" rx="26" ry="8"/>
      <ellipse fill="#FFF" cx="32" cy="40" rx="24" ry="12"/>
      <ellipse fill="#F5F5F5" cx="32" cy="38" rx="20" ry="8"/>
      <ellipse fill="#70AD47" cx="28" cy="36" rx="6" ry="3"/>
      <ellipse fill="#C55A11" cx="38" cy="38" rx="5" ry="4"/>
    </svg>
  ),
  cheese: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#FFD966" d="M8 48 L32 16 L56 48 Z"/>
      <path fill="#FFC000" d="M8 48 L56 48 L56 52 L8 52 Z"/>
      <circle fill="#FFF5CC" cx="24" cy="40" r="4"/>
      <circle fill="#FFF5CC" cx="40" cy="44" r="3"/>
      <circle fill="#FFF5CC" cx="32" cy="36" r="2"/>
    </svg>
  ),
  chicken: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#C55A11" cx="32" cy="40" rx="16" ry="12"/>
      <ellipse fill="#ED7D31" cx="32" cy="36" rx="14" ry="10"/>
      <circle fill="#C55A11" cx="20" cy="44" r="6"/>
      <rect fill="#FFF" x="18" y="48" width="4" height="8"/>
      <rect fill="#FFF" x="26" y="50" width="2" height="6"/>
    </svg>
  ),
  children: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#FFE0BD" cx="20" cy="16" r="8"/>
      <circle fill="#FFE0BD" cx="44" cy="16" r="8"/>
      <path fill="#5B9BD5" d="M12 28 L20 48 L28 28 Q24 24 20 24 Q16 24 12 28"/>
      <path fill="#ED7D31" d="M36 28 L44 48 L52 28 Q48 24 44 24 Q40 24 36 28"/>
      <circle fill="#1F4E79" cx="18" cy="14" r="1.5"/>
      <circle fill="#1F4E79" cx="22" cy="14" r="1.5"/>
      <circle fill="#1F4E79" cx="42" cy="14" r="1.5"/>
      <circle fill="#1F4E79" cx="46" cy="14" r="1.5"/>
      <path fill="#8B4513" d="M14 10 Q14 4 20 4 Q26 4 26 10"/>
      <path fill="#FFD966" d="M38 8 Q38 2 44 2 Q50 2 50 8 L50 12 L38 12 Z"/>
    </svg>
  ),
  chips: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#C00000" d="M16 16 L20 56 L44 56 L48 16 Q40 12 32 12 Q24 12 16 16"/>
      <rect fill="#FFD966" x="22" y="24" width="4" height="16" rx="2" transform="rotate(-10 24 32)"/>
      <rect fill="#FFD966" x="30" y="22" width="4" height="18" rx="2"/>
      <rect fill="#FFD966" x="38" y="24" width="4" height="16" rx="2" transform="rotate(10 40 32)"/>
      <path fill="#FFF" d="M20 20 Q32 16 44 20" stroke="#FFF" strokeWidth="2" fill="none"/>
    </svg>
  ),
  kitchen: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <rect fill="#A5A5A5" x="8" y="20" width="48" height="36"/>
      <rect fill="#1F4E79" x="12" y="24" width="18" height="14"/>
      <rect fill="#1F4E79" x="34" y="24" width="18" height="14"/>
      <rect fill="#5B9BD5" x="14" y="26" width="14" height="10"/>
      <rect fill="#5B9BD5" x="36" y="26" width="14" height="10"/>
      <circle fill="#2D2D2D" cx="20" cy="48" r="4"/>
      <circle fill="#2D2D2D" cx="32" cy="48" r="4"/>
      <circle fill="#2D2D2D" cx="44" cy="48" r="4"/>
      <circle fill="#C00000" cx="20" cy="48" r="2"/>
    </svg>
  ),
  chair: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <rect fill="#8B4513" x="16" y="8" width="32" height="4"/>
      <rect fill="#A0522D" x="16" y="12" width="32" height="24"/>
      <rect fill="#8B4513" x="16" y="36" width="32" height="4"/>
      <rect fill="#8B4513" x="16" y="40" width="4" height="20"/>
      <rect fill="#8B4513" x="44" y="40" width="4" height="20"/>
      <rect fill="#8B4513" x="16" y="12" width="4" height="24"/>
    </svg>
  ),
  chocolate: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <rect fill="#8B4513" x="12" y="16" width="40" height="32" rx="4"/>
      <rect fill="#A0522D" x="16" y="20" width="10" height="10"/>
      <rect fill="#A0522D" x="28" y="20" width="10" height="10"/>
      <rect fill="#A0522D" x="16" y="32" width="10" height="10"/>
      <rect fill="#A0522D" x="28" y="32" width="10" height="10"/>
      <rect fill="#D4A574" x="40" y="16" width="12" height="32" rx="2"/>
      <path fill="#C00000" d="M40 8 L52 8 L52 16 L40 16 Z"/>
    </svg>
  ),
  sandwich: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#DEB887" d="M8 24 Q32 16 56 24 L56 28 Q32 20 8 28 Z"/>
      <rect fill="#70AD47" x="12" y="28" width="40" height="4"/>
      <rect fill="#C00000" x="12" y="32" width="40" height="4"/>
      <rect fill="#FFD966" x="12" y="36" width="40" height="4"/>
      <path fill="#DEB887" d="M8 40 Q32 48 56 40 L56 44 Q32 52 8 44 Z"/>
    </svg>
  ),
  birthday: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#FFB6C1" cx="32" cy="48" rx="24" ry="12"/>
      <rect fill="#FF69B4" x="12" y="32" width="40" height="16"/>
      <rect fill="#FFB6C1" x="12" y="28" width="40" height="8"/>
      <rect fill="#FFD966" x="30" y="12" width="4" height="16"/>
      <ellipse fill="#FF6600" cx="32" cy="10" rx="4" ry="6"/>
      <ellipse fill="#FFFF00" cx="32" cy="10" rx="2" ry="4"/>
      <circle fill="#FFF" x="16" y="36" r="2"/>
      <circle fill="#FFF" cx="24" cy="40" r="2"/>
      <circle fill="#FFF" cx="40" cy="38" r="2"/>
    </svg>
  ),
  thankyou: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#FF6B6B" d="M32 56 L12 36 Q4 28 12 20 Q20 12 32 24 Q44 12 52 20 Q60 28 52 36 Z"/>
      <path fill="#FF8E8E" d="M32 48 L16 32 Q12 28 16 24 Q20 20 28 28"/>
    </svg>
  ),
  father: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#FFE0BD" cx="32" cy="18" r="12"/>
      <path fill="#4A4A4A" d="M20 14 Q20 6 32 6 Q44 6 44 14 Q40 12 32 12 Q24 12 20 14"/>
      <rect fill="#4472C4" x="20" y="30" width="24" height="28"/>
      <path fill="#2F5496" d="M20 30 L32 40 L44 30"/>
      <circle fill="#1F4E79" cx="28" cy="16" r="2"/>
      <circle fill="#1F4E79" cx="36" cy="16" r="2"/>
      <rect fill="#FFE0BD" x="26" y="22" width="12" height="4" rx="2"/>
    </svg>
  ),
  mother: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#FFE0BD" cx="32" cy="18" r="12"/>
      <path fill="#8B4513" d="M16 20 Q16 4 32 4 Q48 4 48 20 Q48 12 32 16 Q16 12 16 20"/>
      <path fill="#8B4513" d="M16 20 L12 36 L20 32 Z"/>
      <path fill="#8B4513" d="M48 20 L52 36 L44 32 Z"/>
      <path fill="#ED7D31" d="M20 30 L32 58 L44 30 Q40 28 32 28 Q24 28 20 30"/>
      <circle fill="#1F4E79" cx="28" cy="16" r="2"/>
      <circle fill="#1F4E79" cx="36" cy="16" r="2"/>
      <path fill="#E06666" d="M28 22 Q32 25 36 22"/>
    </svg>
  ),
  mouth: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#FFE0BD" cx="32" cy="32" rx="24" ry="20"/>
      <ellipse fill="#C00000" cx="32" cy="36" rx="16" ry="10"/>
      <ellipse fill="#FF6B6B" cx="32" cy="32" rx="12" ry="6"/>
      <path fill="#FFF" d="M20 32 Q32 28 44 32 L44 34 Q32 30 20 34 Z"/>
    </svg>
  ),
  teeth: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <rect fill="#FFF" x="8" y="24" width="12" height="16" rx="2"/>
      <rect fill="#FFF" x="22" y="24" width="10" height="18" rx="2"/>
      <rect fill="#FFF" x="34" y="24" width="10" height="18" rx="2"/>
      <rect fill="#FFF" x="46" y="24" width="12" height="16" rx="2"/>
      <path fill="#FFB6C1" d="M8 20 L56 20 L56 24 L8 24 Z"/>
      <ellipse fill="#F5F5F5" cx="14" cy="30" rx="4" ry="8"/>
      <ellipse fill="#F5F5F5" cx="27" cy="32" rx="3" ry="9"/>
      <ellipse fill="#F5F5F5" cx="39" cy="32" rx="3" ry="9"/>
      <ellipse fill="#F5F5F5" cx="52" cy="30" rx="4" ry="8"/>
    </svg>
  ),
  thirsty: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <path fill="#5B9BD5" d="M20 56 L20 28 Q20 20 28 20 L36 20 Q44 20 44 28 L44 56 Z"/>
      <path fill="#87CEEB" d="M24 52 L24 32 Q24 28 28 28 L36 28 Q40 28 40 32 L40 52 Z"/>
      <ellipse fill="#FFF" cx="28" cy="36" rx="2" ry="4" opacity="0.6"/>
      <path fill="#5B9BD5" d="M16 20 L24 8 L40 8 L48 20 Z"/>
    </svg>
  ),
  three: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#5B9BD5" cx="32" cy="32" r="28"/>
      <text x="32" y="44" fontSize="32" fontWeight="bold" fill="#FFF" textAnchor="middle">3</text>
    </svg>
  ),
  balls: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#FFF" cx="32" cy="32" r="20" stroke="#1F4E79" strokeWidth="2"/>
      <path fill="none" stroke="#1F4E79" strokeWidth="2" d="M12 32 Q32 20 52 32"/>
      <path fill="none" stroke="#1F4E79" strokeWidth="2" d="M12 32 Q32 44 52 32"/>
      <path fill="none" stroke="#1F4E79" strokeWidth="2" d="M32 12 L32 52"/>
    </svg>
  ),
  apples: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse fill="#C00000" cx="32" cy="38" rx="18" ry="20"/>
      <ellipse fill="#FF4444" cx="26" cy="32" rx="6" ry="8"/>
      <rect fill="#8B4513" x="30" y="12" width="4" height="10"/>
      <ellipse fill="#70AD47" cx="38" cy="14" rx="8" ry="4" transform="rotate(30 38 14)"/>
    </svg>
  ),
  cookies: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <circle fill="#DEB887" cx="32" cy="32" r="22"/>
      <circle fill="#8B4513" cx="24" cy="26" r="4"/>
      <circle fill="#8B4513" cx="38" cy="24" r="3"/>
      <circle fill="#8B4513" cx="28" cy="38" r="4"/>
      <circle fill="#8B4513" cx="40" cy="36" r="3"/>
      <circle fill="#8B4513" cx="32" cy="44" r="3"/>
    </svg>
  ),
  chairs: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <rect fill="#8B4513" x="16" y="8" width="32" height="4"/>
      <rect fill="#A0522D" x="16" y="12" width="32" height="24"/>
      <rect fill="#8B4513" x="16" y="36" width="32" height="4"/>
      <rect fill="#8B4513" x="16" y="40" width="4" height="20"/>
      <rect fill="#8B4513" x="44" y="40" width="4" height="20"/>
      <rect fill="#8B4513" x="16" y="12" width="4" height="24"/>
    </svg>
  ),
};

const Icon = ({ name, size = 64 }) => {
  const icon = icons[name.toLowerCase().replace(' ', '')];
  if (!icon) {
    return <span style={{ fontSize: size * 0.8 }}>{name}</span>;
  }
  return (
    <div style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      {React.cloneElement(icon, { width: size, height: size })}
    </div>
  );
};

// ============================================
// DATA BANKS
// ============================================

const WORD_BANK = {
  sh: [
    { word: 'ship', hebrew: 'אונייה', icon: 'ship' },
    { word: 'fish', hebrew: 'דג', icon: 'fish' },
    { word: 'shoe', hebrew: 'נעל', icon: 'shoe' },
    { word: 'shop', hebrew: 'חנות', icon: 'shop' },
    { word: 'she', hebrew: 'היא', icon: 'she' },
    { word: 'shirt', hebrew: 'חולצה', icon: 'shirt' },
    { word: 'sheep', hebrew: 'כבשה', icon: 'sheep' },
    { word: 'dish', hebrew: 'צלחת', icon: 'dish' },
  ],
  ch: [
    { word: 'cheese', hebrew: 'גבינה', icon: 'cheese' },
    { word: 'chicken', hebrew: 'עוף', icon: 'chicken' },
    { word: 'children', hebrew: 'ילדים', icon: 'children' },
    { word: 'chips', hebrew: "צ'יפס", icon: 'chips' },
    { word: 'kitchen', hebrew: 'מטבח', icon: 'kitchen' },
    { word: 'chair', hebrew: 'כיסא', icon: 'chair' },
    { word: 'chocolate', hebrew: 'שוקולד', icon: 'chocolate' },
    { word: 'sandwich', hebrew: "סנדוויץ'", icon: 'sandwich' },
  ],
  th: [
    { word: 'birthday', hebrew: 'יום הולדת', icon: 'birthday' },
    { word: 'thank you', hebrew: 'תודה', icon: 'thankyou' },
    { word: 'father', hebrew: 'אבא', icon: 'father' },
    { word: 'mother', hebrew: 'אמא', icon: 'mother' },
    { word: 'mouth', hebrew: 'פה', icon: 'mouth' },
    { word: 'teeth', hebrew: 'שיניים', icon: 'teeth' },
    { word: 'thirsty', hebrew: 'צמא', icon: 'thirsty' },
    { word: 'three', hebrew: 'שלוש', icon: 'three' },
  ],
};

const SORTING_WORDS = {
  numbers: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  food: ['bread', 'fish', 'meat', 'juice', 'salad', 'cookie', 'jam', 'tea', 'coffee', 'water'],
};

const SENTENCE_COMPLETION = [
  { sentence: 'I drink ___.', options: ['onion', 'water'], correct: 'water', explanation: 'אנחנו שותים מים (water), לא בצל!' },
  { sentence: 'The ___ is orange.', options: ['carrot', 'chair'], correct: 'carrot', explanation: 'גזר (carrot) הוא כתום.' },
  { sentence: 'I am ___. I want water.', options: ['hungry', 'thirsty'], correct: 'thirsty', explanation: 'כשרוצים מים, אנחנו צמאים (thirsty).' },
  { sentence: 'I see a ___.', options: ['fish', 'dish'], correct: 'fish', explanation: 'fish = דג, dish = צלחת.' },
  { sentence: 'I like ___.', options: ['chocolate', 'chair'], correct: 'chocolate', explanation: 'אוהבים שוקולד, לא כיסא!' },
  { sentence: 'My favorite ___ is banana.', options: ['fruit', 'table'], correct: 'fruit', explanation: 'בננה היא פרי (fruit).' },
  { sentence: 'The ___ is red and round.', options: ['tomato', 'mother'], correct: 'tomato', explanation: 'עגבנייה (tomato) אדומה ועגולה.' },
  { sentence: 'Put the food on the ___.', options: ['table', 'teeth'], correct: 'table', explanation: 'שמים אוכל על שולחן (table).' },
];

const READING_COMPREHENSION = {
  text: `Tom is hungry.
He goes to the restaurant.
Tom wants fish and salad.
He drinks water.`,
  questions: [
    { question: 'Tom is thirsty.', answer: false, explanation: 'טום רעב (hungry), לא צמא.' },
    { question: 'Tom goes to the restaurant.', answer: true, explanation: 'נכון! טום הולך למסעדה.' },
    { question: 'Tom wants meat.', answer: false, explanation: 'טום רוצה דג וסלט, לא בשר.' },
    { question: 'Tom drinks juice.', answer: false, explanation: 'טום שותה מים (water), לא מיץ.' },
  ],
};

const PICTURE_SENTENCE_DATA = [
  { count: 2, item: 'balls', icon: 'balls' },
  { count: 3, item: 'apples', icon: 'apples' },
  { count: 1, item: 'fish', icon: 'fish' },
  { count: 4, item: 'cookies', icon: 'cookies' },
  { count: 5, item: 'chairs', icon: 'chairs' },
];

const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five'];

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    direction: 'rtl',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%)',
    fontFamily: "'Rubik', 'Segoe UI', sans-serif",
    padding: '20px',
    boxSizing: 'border-box',
  },
  card: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '32px',
    maxWidth: '800px',
    margin: '0 auto',
    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '2px solid #e8e8e8',
    flexWrap: 'wrap',
    gap: '12px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#2d3748',
    margin: 0,
  },
  progress: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  progressDot: (active, completed) => ({
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    background: completed ? '#48bb78' : active ? '#4299e1' : '#e2e8f0',
    transition: 'all 0.3s ease',
  }),
  stars: {
    fontSize: '20px',
    color: '#ecc94b',
  },
  button: (variant = 'primary', disabled = false) => ({
    padding: '14px 28px',
    fontSize: '18px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '14px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.5 : 1,
    background: variant === 'primary' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' :
                variant === 'success' ? 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)' :
                variant === 'secondary' ? '#e2e8f0' : '#ffffff',
    color: variant === 'secondary' ? '#4a5568' : '#ffffff',
    boxShadow: variant !== 'secondary' ? '0 4px 14px rgba(102, 126, 234, 0.4)' : 'none',
  }),
  optionButton: (selected, correct, showResult) => {
    let bg = '#f7fafc';
    let border = '3px solid #e2e8f0';
    let color = '#2d3748';
    
    if (showResult && selected) {
      if (correct) {
        bg = '#c6f6d5';
        border = '3px solid #48bb78';
        color = '#276749';
      } else {
        bg = '#fed7d7';
        border = '3px solid #fc8181';
        color = '#c53030';
      }
    } else if (selected) {
      bg = '#ebf8ff';
      border = '3px solid #4299e1';
      color = '#2b6cb0';
    }
    
    return {
      padding: '18px 24px',
      fontSize: '20px',
      fontWeight: '600',
      border,
      borderRadius: '14px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      background: bg,
      color,
      minWidth: '120px',
      textAlign: 'center',
    };
  },
  iconContainer: {
    marginBottom: '16px',
    display: 'flex',
    justifyContent: 'center',
  },
  feedback: (isCorrect) => ({
    padding: '14px 20px',
    borderRadius: '12px',
    marginTop: '20px',
    background: isCorrect ? '#c6f6d5' : '#feebc8',
    color: isCorrect ? '#276749' : '#744210',
    fontSize: '16px',
    fontWeight: '500',
    textAlign: 'center',
  }),
  moduleCard: (selected) => ({
    padding: '20px',
    borderRadius: '18px',
    border: selected ? '3px solid #667eea' : '3px solid #e2e8f0',
    background: selected ? '#f0f4ff' : '#ffffff',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'center',
  }),
  sortColumn: {
    flex: 1,
    minHeight: '180px',
    background: '#f7fafc',
    borderRadius: '14px',
    padding: '14px',
    border: '2px dashed #cbd5e0',
  },
  sortItem: (isDragging) => ({
    padding: '10px 16px',
    background: isDragging ? '#ebf8ff' : '#ffffff',
    borderRadius: '10px',
    marginBottom: '8px',
    cursor: 'grab',
    border: '2px solid #e2e8f0',
    fontSize: '16px',
    fontWeight: '500',
    textAlign: 'center',
    transition: 'all 0.2s ease',
  }),
  readingText: {
    background: '#f7fafc',
    padding: '20px',
    borderRadius: '14px',
    fontSize: '20px',
    lineHeight: '1.8',
    marginBottom: '20px',
    border: '2px solid #e2e8f0',
  },
  yesNoButton: (selected, isYes, showResult, correct) => {
    let bg = isYes ? '#e6fffa' : '#fff5f5';
    let border = isYes ? '3px solid #38b2ac' : '3px solid #fc8181';
    let color = isYes ? '#234e52' : '#742a2a';
    
    if (showResult && selected) {
      if (correct) {
        bg = '#c6f6d5';
        border = '3px solid #48bb78';
      } else {
        bg = '#fed7d7';
        border = '3px solid #e53e3e';
      }
    } else if (selected) {
      bg = isYes ? '#b2f5ea' : '#feb2b2';
    }
    
    return {
      padding: '14px 36px',
      fontSize: '20px',
      fontWeight: '700',
      border,
      borderRadius: '14px',
      cursor: 'pointer',
      background: bg,
      color,
      transition: 'all 0.2s ease',
    };
  },
  sentenceBuilder: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    background: '#f7fafc',
    borderRadius: '14px',
    minHeight: '70px',
    marginBottom: '18px',
    direction: 'ltr',
  },
  wordSlot: (filled) => ({
    padding: '10px 18px',
    background: filled ? '#ebf8ff' : '#ffffff',
    border: filled ? '2px solid #4299e1' : '2px dashed #cbd5e0',
    borderRadius: '10px',
    minWidth: '90px',
    fontSize: '18px',
    fontWeight: '600',
    color: filled ? '#2b6cb0' : '#a0aec0',
    textAlign: 'center',
  }),
  wordOption: (selected, disabled) => ({
    padding: '10px 18px',
    background: selected ? '#c6f6d5' : disabled ? '#e2e8f0' : '#ffffff',
    border: '2px solid ' + (selected ? '#48bb78' : '#e2e8f0'),
    borderRadius: '10px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    opacity: disabled && !selected ? 0.5 : 1,
    transition: 'all 0.2s ease',
  }),
  timerBar: (percentage) => ({
    height: '8px',
    background: '#e2e8f0',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '18px',
  }),
  timerFill: (percentage) => ({
    height: '100%',
    width: `${percentage}%`,
    background: percentage > 50 ? '#48bb78' : percentage > 25 ? '#ecc94b' : '#fc8181',
    transition: 'width 1s linear, background 0.3s ease',
  }),
  scoreCard: {
    textAlign: 'center',
    padding: '36px',
  },
  scoreBig: {
    fontSize: '64px',
    fontWeight: '700',
    color: '#667eea',
    marginBottom: '14px',
  },
  scoreLabel: {
    fontSize: '22px',
    color: '#4a5568',
    marginBottom: '20px',
  },
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

const shuffle = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const getRandomItems = (array, count) => {
  return shuffle(array).slice(0, count);
};

// ============================================
// COMPONENTS
// ============================================

const Header = ({ title, currentStep, totalSteps, stars }) => (
  <div style={styles.header}>
    <h1 style={styles.title}>{title}</h1>
    <div style={styles.progress}>
      {Array.from({ length: Math.min(totalSteps, 10) }, (_, i) => (
        <div
          key={i}
          style={styles.progressDot(i === currentStep, i < currentStep)}
        />
      ))}
    </div>
    <div style={styles.stars}>
      {'⭐'.repeat(stars)}{'☆'.repeat(Math.max(0, 5 - stars))}
    </div>
  </div>
);

const Feedback = ({ isCorrect, message }) => (
  <div style={styles.feedback(isCorrect)}>
    {isCorrect ? '🎉 ' : '💡 '}{message}
  </div>
);

// ============================================
// MODULE 1: SOUNDS (SH/CH/TH)
// ============================================

const SoundsModule = ({ onComplete, onBack }) => {
  const [phase, setPhase] = useState(0);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);
  
  const allWords = [...WORD_BANK.sh, ...WORD_BANK.ch, ...WORD_BANK.th];
  
  const [questions] = useState(() => {
    const phase0 = getRandomItems(allWords, 6).map(item => {
      const sound = WORD_BANK.sh.includes(item) ? 'SH' : WORD_BANK.ch.includes(item) ? 'CH' : 'TH';
      const wrongSounds = ['SH', 'CH', 'TH'].filter(s => s !== sound);
      return {
        type: 'recognition',
        item,
        correctSound: sound,
        options: shuffle([sound, wrongSounds[Math.floor(Math.random() * 2)]]),
      };
    });
    
    const phase1 = ['SH', 'SH', 'CH', 'CH', 'TH', 'TH'].map(sound => {
      const soundWords = sound === 'SH' ? WORD_BANK.sh : sound === 'CH' ? WORD_BANK.ch : WORD_BANK.th;
      const otherWords = allWords.filter(w => !soundWords.includes(w));
      const correct = soundWords[Math.floor(Math.random() * soundWords.length)];
      const wrong1 = otherWords[Math.floor(Math.random() * otherWords.length)];
      const wrong2 = otherWords.filter(w => w !== wrong1)[Math.floor(Math.random() * (otherWords.length - 1))];
      return {
        type: 'identification',
        sound,
        correct,
        options: shuffle([correct, wrong1, wrong2]),
      };
    });
    
    const phase2 = getRandomItems(allWords, 6).map(item => {
      const actualSound = WORD_BANK.sh.includes(item) ? 'SH' : WORD_BANK.ch.includes(item) ? 'CH' : 'TH';
      const askAbout = ['SH', 'CH', 'TH'][Math.floor(Math.random() * 3)];
      return {
        type: 'confusion',
        item,
        askSound: askAbout,
        correct: actualSound === askAbout,
      };
    });
    
    return [phase0, phase1, phase2];
  });
  
  const currentQuestions = questions[phase];
  const currentQ = currentQuestions[step];
  const totalInPhase = currentQuestions.length;
  
  const handleSelect = (answer) => {
    if (showResult) return;
    setSelected(answer);
  };
  
  const handleSubmit = () => {
    if (selected === null) return;
    setShowResult(true);
    
    let isCorrect = false;
    if (currentQ.type === 'recognition') {
      isCorrect = selected === currentQ.correctSound;
    } else if (currentQ.type === 'identification') {
      isCorrect = selected.word === currentQ.correct.word;
    } else {
      isCorrect = selected === currentQ.correct;
    }
    
    if (isCorrect) {
      setStars(s => Math.min(5, s + 1));
    }
  };
  
  const handleNext = () => {
    if (step < totalInPhase - 1) {
      setStep(s => s + 1);
      setSelected(null);
      setShowResult(false);
    } else if (phase < 2) {
      setPhase(p => p + 1);
      setStep(0);
      setSelected(null);
      setShowResult(false);
    } else {
      onComplete(stars);
    }
  };
  
  const getPhaseTitle = () => {
    if (phase === 0) return 'זיהוי צליל';
    if (phase === 1) return 'מציאת מילה';
    return 'בלבול מכוון';
  };
  
  const renderQuestion = () => {
    if (currentQ.type === 'recognition') {
      const isCorrect = selected === currentQ.correctSound;
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={styles.iconContainer}><Icon name={currentQ.item.icon} size={80} /></div>
          <p style={{ fontSize: '22px', marginBottom: '6px', fontWeight: '600' }}>{currentQ.item.hebrew}</p>
          <p style={{ fontSize: '18px', marginBottom: '18px', color: '#4a5568' }}>איזה צליל יש במילה באנגלית?</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button
                key={opt}
                style={styles.optionButton(selected === opt, selected === opt && showResult && isCorrect, showResult)}
                onClick={() => handleSelect(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          {showResult && (
            <Feedback
              isCorrect={isCorrect}
              message={isCorrect ? `מצוין! ${currentQ.item.word} מתחיל ב-${currentQ.correctSound}` : `הצליל הנכון הוא ${currentQ.correctSound} - המילה היא ${currentQ.item.word}`}
            />
          )}
        </div>
      );
    }
    
    if (currentQ.type === 'identification') {
      const isCorrect = selected && selected.word === currentQ.correct.word;
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            fontSize: '42px', 
            fontWeight: '700', 
            color: '#667eea',
            background: '#f0f4ff',
            padding: '20px 42px',
            borderRadius: '14px',
            display: 'inline-block',
            marginBottom: '20px'
          }}>
            {currentQ.sound}
          </div>
          <p style={{ fontSize: '18px', marginBottom: '18px' }}>איזו מילה מכילה את הצליל?</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {currentQ.options.map(opt => (
              <button
                key={opt.word}
                style={styles.optionButton(
                  selected && selected.word === opt.word,
                  selected && selected.word === opt.word && showResult && isCorrect,
                  showResult
                )}
                onClick={() => handleSelect(opt)}
              >
                <div style={{ marginBottom: '6px' }}><Icon name={opt.icon} size={48} /></div>
                <div style={{ fontSize: '14px', color: '#4a5568' }}>{opt.hebrew}</div>
              </button>
            ))}
          </div>
          {showResult && (
            <Feedback
              isCorrect={isCorrect}
              message={isCorrect ? 'נכון מאוד!' : `התשובה: ${currentQ.correct.word}`}
            />
          )}
        </div>
      );
    }
    
    const isCorrect = selected === currentQ.correct;
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={styles.iconContainer}><Icon name={currentQ.item.icon} size={80} /></div>
        <p style={{ fontSize: '26px', marginBottom: '6px', fontWeight: '600' }}>{currentQ.item.hebrew}</p>
        <p style={{ fontSize: '18px', marginBottom: '20px', color: '#4a5568' }}>
          יש במילה את הצליל <span style={{ fontWeight: '700', color: '#667eea' }}>{currentQ.askSound}</span>?
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <button
            style={styles.yesNoButton(selected === true, true, showResult, isCorrect)}
            onClick={() => handleSelect(true)}
          >
            כן ✓
          </button>
          <button
            style={styles.yesNoButton(selected === false, false, showResult, isCorrect)}
            onClick={() => handleSelect(false)}
          >
            לא ✗
          </button>
        </div>
        {showResult && (
          <Feedback
            isCorrect={isCorrect}
            message={isCorrect ? 'יופי!' : currentQ.correct ? `כן, יש ${currentQ.askSound}!` : `לא, אין ${currentQ.askSound}.`}
          />
        )}
      </div>
    );
  };
  
  return (
    <div style={styles.card}>
      <Header
        title={`צלילים - ${getPhaseTitle()}`}
        currentStep={phase * 6 + step}
        totalSteps={18}
        stars={stars}
      />
      {renderQuestion()}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← חזרה</button>
        {!showResult ? (
          <button style={styles.button('primary', selected === null)} onClick={handleSubmit} disabled={selected === null}>
            בדוק תשובה
          </button>
        ) : (
          <button style={styles.button('success')} onClick={handleNext}>
            {step < totalInPhase - 1 || phase < 2 ? 'הבא →' : 'סיום 🎉'}
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================
// MODULE 2: SORTING
// ============================================

const SortingModule = ({ onComplete, onBack }) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [stars, setStars] = useState(0);
  
  const [rounds] = useState(() => [
    { category: 'numbers', label: 'מספרים', words: getRandomItems(SORTING_WORDS.numbers, 5) },
    { category: 'days', label: 'ימים', words: getRandomItems(SORTING_WORDS.days, 5) },
    { category: 'food', label: 'אוכל', words: getRandomItems(SORTING_WORDS.food, 5) },
  ]);
  
  const [allWords, setAllWords] = useState(() => {
    const round = rounds[0];
    const others = Object.entries(SORTING_WORDS)
      .filter(([key]) => key !== round.category)
      .flatMap(([_, words]) => getRandomItems(words, 2));
    return shuffle([...round.words, ...others]);
  });
  
  const [sorted, setSorted] = useState([]);
  const [feedback, setFeedback] = useState(null);
  
  const currentRoundData = rounds[currentRound];
  
  const handleWordClick = (word) => {
    const isCorrect = currentRoundData.words.includes(word);
    
    if (isCorrect) {
      setSorted([...sorted, word]);
      setAllWords(allWords.filter(w => w !== word));
      setFeedback({ correct: true, message: 'נכון! 🎉' });
      
      if (sorted.length + 1 === currentRoundData.words.length) {
        setStars(s => Math.min(5, s + 1));
        setTimeout(() => {
          if (currentRound < 2) {
            const nextRound = rounds[currentRound + 1];
            const others = Object.entries(SORTING_WORDS)
              .filter(([key]) => key !== nextRound.category)
              .flatMap(([_, words]) => getRandomItems(words, 2));
            setAllWords(shuffle([...nextRound.words, ...others]));
            setSorted([]);
            setCurrentRound(r => r + 1);
            setFeedback(null);
          } else {
            onComplete(stars + 1);
          }
        }, 1200);
      }
    } else {
      setFeedback({ correct: false, message: 'לא נכון, נסה שוב!' });
    }
    
    setTimeout(() => setFeedback(null), 1200);
  };
  
  return (
    <div style={styles.card}>
      <Header title={`מיון - ${currentRoundData.label}`} currentStep={currentRound} totalSteps={3} stars={stars} />
      <p style={{ fontSize: '18px', textAlign: 'center', marginBottom: '20px' }}>
        לחץ על המילים שקשורות ל<strong>{currentRoundData.label}</strong>
      </p>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 2, minWidth: '200px' }}>
          <h3 style={{ marginBottom: '14px', color: '#4a5568', fontSize: '16px' }}>מילים לבחירה:</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {allWords.map(word => (
              <button key={word} style={styles.sortItem(false)} onClick={() => handleWordClick(word)}>
                {word}
              </button>
            ))}
          </div>
        </div>
        <div style={styles.sortColumn}>
          <h3 style={{ marginBottom: '14px', color: '#48bb78', fontSize: '16px' }}>{currentRoundData.label} ✓</h3>
          {sorted.map(word => (
            <div key={word} style={{ ...styles.sortItem(false), background: '#c6f6d5', borderColor: '#48bb78' }}>
              {word}
            </div>
          ))}
          {sorted.length === 0 && <p style={{ color: '#a0aec0', textAlign: 'center', fontSize: '14px' }}>לחץ על מילים</p>}
        </div>
      </div>
      {feedback && <Feedback isCorrect={feedback.correct} message={feedback.message} />}
      <p style={{ textAlign: 'center', color: '#718096', marginTop: '14px' }}>
        נמצאו: {sorted.length} / {currentRoundData.words.length}
      </p>
      <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← חזרה</button>
      </div>
    </div>
  );
};

// ============================================
// MODULE 3: SENTENCE COMPLETION
// ============================================

const SentenceModule = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);
  
  const [questions] = useState(() => shuffle([...SENTENCE_COMPLETION]));
  const currentQ = questions[step];
  
  const handleSelect = (option) => {
    if (showResult) return;
    setSelected(option);
  };
  
  const handleSubmit = () => {
    if (!selected) return;
    setShowResult(true);
    if (selected === currentQ.correct) setStars(s => Math.min(5, s + 1));
  };
  
  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(s => s + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      onComplete(stars);
    }
  };
  
  const isCorrect = selected === currentQ.correct;
  const sentenceParts = currentQ.sentence.split('___');
  
  return (
    <div style={styles.card}>
      <Header title="השלמת משפטים" currentStep={step} totalSteps={questions.length} stars={stars} />
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: '24px',
          fontWeight: '600',
          marginBottom: '28px',
          padding: '20px',
          background: '#f7fafc',
          borderRadius: '14px',
        }}>
          {sentenceParts[0]}
          <span style={{
            padding: '4px 14px',
            background: showResult ? (isCorrect ? '#c6f6d5' : '#fed7d7') : '#ebf8ff',
            borderRadius: '8px',
            margin: '0 6px',
            borderBottom: '3px solid ' + (showResult ? (isCorrect ? '#48bb78' : '#fc8181') : '#4299e1'),
          }}>
            {selected || '___'}
          </span>
          {sentenceParts[1]}
        </div>
        <p style={{ fontSize: '18px', marginBottom: '18px', color: '#4a5568' }}>בחר מילה:</p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          {currentQ.options.map(opt => (
            <button
              key={opt}
              style={styles.optionButton(selected === opt, selected === opt && isCorrect, showResult)}
              onClick={() => handleSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        {showResult && <Feedback isCorrect={isCorrect} message={isCorrect ? 'מעולה!' : currentQ.explanation} />}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← חזרה</button>
        {!showResult ? (
          <button style={styles.button('primary', !selected)} onClick={handleSubmit} disabled={!selected}>בדוק תשובה</button>
        ) : (
          <button style={styles.button('success')} onClick={handleNext}>
            {step < questions.length - 1 ? 'הבא →' : 'סיום 🎉'}
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================
// MODULE 4: READING COMPREHENSION
// ============================================

const ReadingModule = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);
  const [showText, setShowText] = useState(true);
  
  const questions = READING_COMPREHENSION.questions;
  const currentQ = questions[step];
  
  const handleSelect = (answer) => {
    if (showResult) return;
    setSelected(answer);
  };
  
  const handleSubmit = () => {
    if (selected === null) return;
    setShowResult(true);
    if (selected === currentQ.answer) setStars(s => Math.min(5, s + 1));
  };
  
  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(s => s + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      onComplete(stars);
    }
  };
  
  const isCorrect = selected === currentQ.answer;
  
  return (
    <div style={styles.card}>
      <Header title="הבנת הנקרא" currentStep={step} totalSteps={questions.length} stars={stars} />
      {showText && (
        <div style={styles.readingText}>
          <h3 style={{ marginBottom: '14px', color: '#4a5568', fontSize: '16px' }}>קרא את הטקסט:</h3>
          {READING_COMPREHENSION.text.split('\n').map((line, i) => (
            <p key={i} style={{ margin: '6px 0' }}>{line}</p>
          ))}
        </div>
      )}
      <button 
        style={{ ...styles.button('secondary'), marginBottom: '20px', padding: '6px 14px', fontSize: '14px' }}
        onClick={() => setShowText(!showText)}
      >
        {showText ? 'הסתר טקסט' : 'הצג טקסט'}
      </button>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: '22px',
          fontWeight: '600',
          marginBottom: '20px',
          padding: '18px',
          background: '#f7fafc',
          borderRadius: '14px',
        }}>
          {currentQ.question}
        </div>
        <p style={{ fontSize: '18px', marginBottom: '18px', color: '#4a5568' }}>נכון או לא?</p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <button style={styles.yesNoButton(selected === true, true, showResult, isCorrect)} onClick={() => handleSelect(true)}>
            Yes ✓
          </button>
          <button style={styles.yesNoButton(selected === false, false, showResult, isCorrect)} onClick={() => handleSelect(false)}>
            No ✗
          </button>
        </div>
        {showResult && <Feedback isCorrect={isCorrect} message={isCorrect ? 'יופי!' : currentQ.explanation} />}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← חזרה</button>
        {!showResult ? (
          <button style={styles.button('primary', selected === null)} onClick={handleSubmit} disabled={selected === null}>בדוק תשובה</button>
        ) : (
          <button style={styles.button('success')} onClick={handleNext}>
            {step < questions.length - 1 ? 'הבא →' : 'סיום 🎉'}
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================
// MODULE 5: PICTURE SENTENCES
// ============================================

const PictureSentenceModule = ({ onComplete, onBack }) => {
  const [phase, setPhase] = useState(0);
  const [step, setStep] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);
  const [freeInput, setFreeInput] = useState('');
  
  const [questions] = useState(() => shuffle([...PICTURE_SENTENCE_DATA]));
  const currentQ = questions[step];
  
  const handleSubmit = () => {
    if (phase < 2 && (!selectedNumber || !selectedItem)) return;
    if (phase === 2 && !freeInput.trim()) return;
    setShowResult(true);
    
    let isCorrect = false;
    if (phase < 2) {
      isCorrect = selectedNumber === NUMBER_WORDS[currentQ.count - 1] && selectedItem === currentQ.item;
    } else {
      const expected = `I see ${NUMBER_WORDS[currentQ.count - 1]} ${currentQ.item}`;
      isCorrect = freeInput.toLowerCase().trim() === expected.toLowerCase();
    }
    if (isCorrect) setStars(s => Math.min(5, s + 1));
  };
  
  const handleNext = () => {
    if (step < 1) {
      setStep(s => s + 1);
    } else if (phase < 2) {
      setPhase(p => p + 1);
      setStep(0);
    } else {
      onComplete(stars);
    }
    setSelectedNumber(null);
    setSelectedItem(null);
    setShowResult(false);
    setFreeInput('');
  };
  
  const isCorrect = phase < 2 
    ? (selectedNumber === NUMBER_WORDS[currentQ.count - 1] && selectedItem === currentQ.item)
    : freeInput.toLowerCase().trim() === `I see ${NUMBER_WORDS[currentQ.count - 1]} ${currentQ.item}`.toLowerCase();
  
  const getPhaseTitle = () => {
    if (phase === 0) return 'בנייה מודרכת';
    if (phase === 1) return 'השלמה';
    return 'כתיבה חופשית';
  };
  
  return (
    <div style={styles.card}>
      <Header title={`משפטים - ${getPhaseTitle()}`} currentStep={phase * 2 + step} totalSteps={6} stars={stars} />
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {Array.from({ length: currentQ.count }, (_, i) => (
            <Icon key={i} name={currentQ.icon} size={56} />
          ))}
        </div>
        
        {phase === 0 && (
          <>
            <p style={{ fontSize: '18px', marginBottom: '14px' }}>בנה משפט לפי התמונה:</p>
            <div style={styles.sentenceBuilder}>
              <span style={{ fontSize: '20px', fontWeight: '600' }}>I see</span>
              <div style={styles.wordSlot(selectedNumber)}>{selectedNumber || '___'}</div>
              <div style={styles.wordSlot(selectedItem)}>{selectedItem || '___'}</div>
            </div>
            <div style={{ marginBottom: '14px' }}>
              <p style={{ marginBottom: '6px', color: '#718096', fontSize: '14px' }}>מספר:</p>
              <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {NUMBER_WORDS.map(num => (
                  <button key={num} style={styles.wordOption(selectedNumber === num, false)} onClick={() => !showResult && setSelectedNumber(num)}>
                    {num}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p style={{ marginBottom: '6px', color: '#718096', fontSize: '14px' }}>פריט:</p>
              <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {PICTURE_SENTENCE_DATA.map(p => (
                  <button key={p.item} style={styles.wordOption(selectedItem === p.item, false)} onClick={() => !showResult && setSelectedItem(p.item)}>
                    {p.item}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
        
        {phase === 1 && (
          <>
            <p style={{ fontSize: '18px', marginBottom: '14px' }}>השלם את המשפט:</p>
            <div style={styles.sentenceBuilder}>
              <span style={{ fontSize: '20px', fontWeight: '600' }}>I see</span>
              <div style={styles.wordSlot(selectedNumber)}>{selectedNumber || '___'}</div>
              <div style={styles.wordSlot(selectedItem)}>{selectedItem || '___'}</div>
            </div>
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {shuffle([...NUMBER_WORDS.slice(0, 3), ...PICTURE_SENTENCE_DATA.slice(0, 3).map(p => p.item)]).map(word => (
                <button
                  key={word}
                  style={styles.wordOption(
                    selectedNumber === word || selectedItem === word,
                    (selectedNumber && selectedItem) || (NUMBER_WORDS.includes(word) ? selectedNumber : selectedItem)
                  )}
                  onClick={() => {
                    if (showResult) return;
                    if (NUMBER_WORDS.includes(word) && !selectedNumber) setSelectedNumber(word);
                    else if (!NUMBER_WORDS.includes(word) && !selectedItem) setSelectedItem(word);
                  }}
                >
                  {word}
                </button>
              ))}
            </div>
          </>
        )}
        
        {phase === 2 && (
          <>
            <p style={{ fontSize: '18px', marginBottom: '14px' }}>כתוב משפט שלם:</p>
            <p style={{ fontSize: '14px', color: '#718096', marginBottom: '14px' }}>רמז: I see + מספר + פריט</p>
            <input
              type="text"
              value={freeInput}
              onChange={(e) => !showResult && setFreeInput(e.target.value)}
              placeholder="I see..."
              style={{
                width: '100%',
                maxWidth: '350px',
                padding: '14px',
                fontSize: '20px',
                border: '3px solid #e2e8f0',
                borderRadius: '10px',
                textAlign: 'center',
                direction: 'ltr',
              }}
            />
          </>
        )}
        
        {showResult && (
          <Feedback
            isCorrect={isCorrect}
            message={isCorrect ? 'מעולה!' : `התשובה: I see ${NUMBER_WORDS[currentQ.count - 1]} ${currentQ.item}`}
          />
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← חזרה</button>
        {!showResult ? (
          <button 
            style={styles.button('primary', phase < 2 ? (!selectedNumber || !selectedItem) : !freeInput.trim())} 
            onClick={handleSubmit}
            disabled={phase < 2 ? (!selectedNumber || !selectedItem) : !freeInput.trim()}
          >
            בדוק תשובה
          </button>
        ) : (
          <button style={styles.button('success')} onClick={handleNext}>
            {step < 1 || phase < 2 ? 'הבא →' : 'סיום 🎉'}
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================
// TESTS
// ============================================

const Test1Basic = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  
  const allSoundWords = [...WORD_BANK.sh, ...WORD_BANK.ch, ...WORD_BANK.th];
  
  const [questions] = useState(() => {
    const q = [];
    const soundWords = getRandomItems(allSoundWords, 2);
    soundWords.forEach(item => {
      const sound = WORD_BANK.sh.includes(item) ? 'SH' : WORD_BANK.ch.includes(item) ? 'CH' : 'TH';
      q.push({ type: 'sound', item, correct: sound, options: shuffle(['SH', 'CH', 'TH']) });
    });
    const sentences = getRandomItems(SENTENCE_COMPLETION, 2);
    sentences.forEach(s => q.push({ type: 'sentence', ...s }));
    ['numbers', 'food'].forEach(cat => {
      const correct = SORTING_WORDS[cat][Math.floor(Math.random() * SORTING_WORDS[cat].length)];
      q.push({ type: 'sort', word: correct, correct: cat === 'numbers' ? 'מספרים' : 'אוכל', options: ['מספרים', 'ימים', 'אוכל'] });
    });
    const yesNo = getRandomItems(READING_COMPREHENSION.questions, 2);
    yesNo.forEach(yn => q.push({ type: 'yesno', ...yn }));
    return shuffle(q);
  });
  
  const currentQ = questions[step];
  
  const handleSelect = (answer) => { if (!showResult) setSelected(answer); };
  
  const handleSubmit = () => {
    if (selected === null) return;
    setShowResult(true);
    let isCorrect = currentQ.type === 'yesno' ? selected === currentQ.answer : selected === currentQ.correct;
    if (isCorrect) setScore(s => s + 1);
  };
  
  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(s => s + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };
  
  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div style={styles.card}>
        <div style={styles.scoreCard}>
          <div style={styles.scoreBig}>{percentage}%</div>
          <div style={styles.scoreLabel}>{score} מתוך {questions.length} נכונות</div>
          <div style={{ fontSize: '42px', marginBottom: '20px' }}>
            {percentage >= 80 ? '🏆🎉' : percentage >= 60 ? '⭐👍' : '💪📚'}
          </div>
          <p style={{ fontSize: '18px', color: '#4a5568', marginBottom: '28px' }}>
            {percentage >= 80 ? 'מצוין!' : percentage >= 60 ? 'טוב מאוד!' : 'כדאי לחזור על החומר!'}
          </p>
          <button style={styles.button('primary')} onClick={() => onComplete(Math.ceil(score / 2))}>חזרה לתפריט</button>
        </div>
      </div>
    );
  }
  
  const renderQuestion = () => {
    if (currentQ.type === 'sound') {
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={styles.iconContainer}><Icon name={currentQ.item.icon} size={72} /></div>
          <p style={{ fontSize: '22px', fontWeight: '600', marginBottom: '14px' }}>{currentQ.item.hebrew}</p>
          <p style={{ fontSize: '16px', marginBottom: '18px' }}>איזה צליל יש במילה באנגלית?</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, selected === opt && showResult && opt === currentQ.correct, showResult)} onClick={() => handleSelect(opt)}>
                {opt}
              </button>
            ))}
          </div>
          {showResult && <p style={{ marginTop: '12px', color: '#718096' }}>המילה: {currentQ.item.word}</p>}
        </div>
      );
    }
    if (currentQ.type === 'sentence') {
      const parts = currentQ.sentence.split('___');
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: '600', marginBottom: '20px' }}>
            {parts[0]}<span style={{ color: '#667eea' }}>___</span>{parts[1]}
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, selected === opt && showResult && opt === currentQ.correct, showResult)} onClick={() => handleSelect(opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      );
    }
    if (currentQ.type === 'sort') {
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px', color: '#667eea' }}>{currentQ.word}</div>
          <p style={{ fontSize: '16px', marginBottom: '18px' }}>לאיזו קטגוריה?</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, selected === opt && showResult && opt === currentQ.correct, showResult)} onClick={() => handleSelect(opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '16px', background: '#f7fafc', padding: '14px', borderRadius: '10px', marginBottom: '14px', lineHeight: '1.6' }}>
          {READING_COMPREHENSION.text}
        </div>
        <div style={{ fontSize: '20px', fontWeight: '600', marginBottom: '18px' }}>{currentQ.question}</div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button style={styles.yesNoButton(selected === true, true, showResult, selected === currentQ.answer)} onClick={() => handleSelect(true)}>Yes</button>
          <button style={styles.yesNoButton(selected === false, false, showResult, selected === currentQ.answer)} onClick={() => handleSelect(false)}>No</button>
        </div>
      </div>
    );
  };
  
  return (
    <div style={styles.card}>
      <Header title="מבחן 1: בסיסי" currentStep={step} totalSteps={questions.length} stars={score} />
      {renderQuestion()}
      {showResult && <Feedback isCorrect={currentQ.type === 'yesno' ? selected === currentQ.answer : selected === currentQ.correct} message={currentQ.type === 'yesno' ? (selected === currentQ.answer ? 'נכון!' : 'לא נכון') : (selected === currentQ.correct ? 'נכון!' : 'לא נכון')} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← יציאה</button>
        {!showResult ? (
          <button style={styles.button('primary', selected === null)} onClick={handleSubmit} disabled={selected === null}>בדוק</button>
        ) : (
          <button style={styles.button('success')} onClick={handleNext}>{step < questions.length - 1 ? 'הבא →' : 'סיום'}</button>
        )}
      </div>
    </div>
  );
};

const Test2Applied = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  
  const allSoundWords = [...WORD_BANK.sh, ...WORD_BANK.ch, ...WORD_BANK.th];
  
  const [questions] = useState(() => {
    const q = [];
    const soundWords = getRandomItems(allSoundWords, 2);
    soundWords.forEach(item => {
      const sound = WORD_BANK.sh.includes(item) ? 'SH' : WORD_BANK.ch.includes(item) ? 'CH' : 'TH';
      q.push({ type: 'sound_meaning', item, correct: { sound, hebrew: item.hebrew }, options: shuffle([{ sound, hebrew: item.hebrew }, { sound: 'CH', hebrew: item.hebrew }, { sound, hebrew: allSoundWords.find(w => w !== item).hebrew }]) });
    });
    q.push({ type: 'sort_context', context: 'אני רוצה לאכול משהו', options: shuffle(['bread', 'Monday', 'three']), correct: 'bread' });
    q.push({ type: 'sort_context', context: 'מתי נפגשים?', options: shuffle(['juice', 'Friday', 'five']), correct: 'Friday' });
    const picQ = getRandomItems(PICTURE_SENTENCE_DATA, 2);
    picQ.forEach(p => {
      q.push({
        type: 'pic_sentence', ...p,
        options: shuffle([`I see ${NUMBER_WORDS[p.count - 1]} ${p.item}`, `I see ${NUMBER_WORDS[(p.count % 5)]} ${p.item}`, `I see ${NUMBER_WORDS[p.count - 1]} ${PICTURE_SENTENCE_DATA.find(x => x.item !== p.item).item}`]),
        correct: `I see ${NUMBER_WORDS[p.count - 1]} ${p.item}`,
      });
    });
    q.push({ type: 'reading_combo', text: READING_COMPREHENSION.text, questions: getRandomItems(READING_COMPREHENSION.questions, 2) });
    return q;
  });
  
  const [subStep, setSubStep] = useState(0);
  const currentQ = questions[step];
  
  const handleSelect = (answer) => { if (!showResult) setSelected(answer); };
  
  const handleSubmit = () => {
    if (selected === null) return;
    setShowResult(true);
    let isCorrect = false;
    if (currentQ.type === 'sound_meaning') isCorrect = selected.sound === currentQ.correct.sound && selected.hebrew === currentQ.correct.hebrew;
    else if (currentQ.type === 'sort_context' || currentQ.type === 'pic_sentence') isCorrect = selected === currentQ.correct;
    else if (currentQ.type === 'reading_combo') isCorrect = selected === currentQ.questions[subStep].answer;
    if (isCorrect) setScore(s => s + 1);
  };
  
  const handleNext = () => {
    if (currentQ.type === 'reading_combo' && subStep < currentQ.questions.length - 1) {
      setSubStep(s => s + 1);
      setSelected(null);
      setShowResult(false);
    } else if (step < questions.length - 1) {
      setStep(s => s + 1);
      setSubStep(0);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };
  
  const totalQuestions = questions.reduce((acc, q) => acc + (q.type === 'reading_combo' ? q.questions.length : 1), 0);
  
  if (finished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <div style={styles.card}>
        <div style={styles.scoreCard}>
          <div style={styles.scoreBig}>{percentage}%</div>
          <div style={styles.scoreLabel}>{score} מתוך {totalQuestions} נכונות</div>
          <div style={{ fontSize: '42px', marginBottom: '20px' }}>{percentage >= 80 ? '🏆🎉' : percentage >= 60 ? '⭐👍' : '💪📚'}</div>
          <p style={{ fontSize: '18px', color: '#4a5568', marginBottom: '28px' }}>{percentage >= 80 ? 'מדהים!' : percentage >= 60 ? 'יפה מאוד!' : 'תרגול נוסף יעזור!'}</p>
          <button style={styles.button('primary')} onClick={() => onComplete(Math.ceil(score / 2))}>חזרה לתפריט</button>
        </div>
      </div>
    );
  }
  
  const renderQuestion = () => {
    if (currentQ.type === 'sound_meaning') {
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={styles.iconContainer}><Icon name={currentQ.item.icon} size={72} /></div>
          <p style={{ fontSize: '22px', fontWeight: '600', marginBottom: '6px' }}>{currentQ.item.hebrew}</p>
          <p style={{ fontSize: '14px', color: '#718096', marginBottom: '18px' }}>בחר צליל נכון:</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {currentQ.options.map((opt, i) => (
              <button key={i} style={styles.optionButton(selected === opt, selected === opt && showResult && opt.sound === currentQ.correct.sound && opt.hebrew === currentQ.correct.hebrew, showResult)} onClick={() => handleSelect(opt)}>
                <div>{opt.sound}</div>
              </button>
            ))}
          </div>
          {showResult && <p style={{ marginTop: '12px', color: '#718096' }}>המילה: {currentQ.item.word}</p>}
        </div>
      );
    }
    if (currentQ.type === 'sort_context') {
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '18px', background: '#f7fafc', padding: '14px', borderRadius: '10px', marginBottom: '18px' }}>{currentQ.context}</div>
          <p style={{ marginBottom: '14px' }}>איזו מילה מתאימה?</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, selected === opt && showResult && opt === currentQ.correct, showResult)} onClick={() => handleSelect(opt)}>{opt}</button>
            ))}
          </div>
        </div>
      );
    }
    if (currentQ.type === 'pic_sentence') {
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '14px', flexWrap: 'wrap' }}>
            {Array.from({ length: currentQ.count }, (_, i) => (
              <Icon key={i} name={currentQ.icon} size={42} />
            ))}
          </div>
          <p style={{ marginBottom: '14px' }}>איזה משפט מתאר את התמונה?</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={{ ...styles.optionButton(selected === opt, selected === opt && showResult && opt === currentQ.correct, showResult), width: '100%', maxWidth: '280px' }} onClick={() => handleSelect(opt)}>{opt}</button>
            ))}
          </div>
        </div>
      );
    }
    const currentSubQ = currentQ.questions[subStep];
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '14px', background: '#f7fafc', padding: '14px', borderRadius: '10px', marginBottom: '14px', lineHeight: '1.6', textAlign: 'right' }}>{currentQ.text}</div>
        <p style={{ fontSize: '12px', color: '#718096', marginBottom: '6px' }}>שאלה {subStep + 1} מתוך {currentQ.questions.length}</p>
        <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '14px' }}>{currentSubQ.question}</div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button style={styles.yesNoButton(selected === true, true, showResult, selected === currentSubQ.answer)} onClick={() => handleSelect(true)}>Yes</button>
          <button style={styles.yesNoButton(selected === false, false, showResult, selected === currentSubQ.answer)} onClick={() => handleSelect(false)}>No</button>
        </div>
      </div>
    );
  };
  
  return (
    <div style={styles.card}>
      <Header title="מבחן 2: יישומי" currentStep={step} totalSteps={questions.length} stars={score} />
      {renderQuestion()}
      {showResult && <Feedback isCorrect={currentQ.type === 'reading_combo' ? selected === currentQ.questions[subStep].answer : currentQ.type === 'sound_meaning' ? (selected?.sound === currentQ.correct.sound && selected?.hebrew === currentQ.correct.hebrew) : selected === currentQ.correct} message={(currentQ.type === 'reading_combo' ? selected === currentQ.questions[subStep].answer : currentQ.type === 'sound_meaning' ? (selected?.sound === currentQ.correct.sound && selected?.hebrew === currentQ.correct.hebrew) : selected === currentQ.correct) ? 'נכון!' : 'לא נכון'} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← יציאה</button>
        {!showResult ? (
          <button style={styles.button('primary', selected === null)} onClick={handleSubmit} disabled={selected === null}>בדוק</button>
        ) : (
          <button style={styles.button('success')} onClick={handleNext}>הבא →</button>
        )}
      </div>
    </div>
  );
};

const Test3Challenge = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(90);
  const [finished, setFinished] = useState(false);
  
  const allSoundWords = [...WORD_BANK.sh, ...WORD_BANK.ch, ...WORD_BANK.th];
  
  const [questions] = useState(() => {
    const q = [];
    getRandomItems(allSoundWords, 3).forEach(item => {
      const sound = WORD_BANK.sh.includes(item) ? 'SH' : WORD_BANK.ch.includes(item) ? 'CH' : 'TH';
      q.push({ type: 'sound', word: item.word, correct: sound, options: ['SH', 'CH', 'TH'] });
    });
    getRandomItems(SENTENCE_COMPLETION, 3).forEach(s => q.push({ type: 'sentence', sentence: s.sentence, correct: s.correct, options: s.options }));
    ['numbers', 'days', 'food'].forEach(cat => {
      const word = SORTING_WORDS[cat][Math.floor(Math.random() * SORTING_WORDS[cat].length)];
      q.push({ type: 'sort', word, correct: cat, options: ['numbers', 'days', 'food'] });
    });
    getRandomItems(READING_COMPREHENSION.questions, 3).forEach(yn => q.push({ type: 'yesno', question: yn.question, correct: yn.answer }));
    return shuffle(q);
  });
  
  useEffect(() => {
    if (finished || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { setFinished(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, timeLeft]);
  
  const handleSelect = (answer) => setSelected(answer);
  
  const handleNext = () => {
    const newAnswers = [...answers, { question: questions[step], answer: selected }];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(s => s + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };
  
  if (finished) {
    const score = answers.filter(a => a.question.type === 'yesno' ? a.answer === a.question.correct : a.answer === a.question.correct).length;
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div style={styles.card}>
        <div style={styles.scoreCard}>
          <div style={styles.scoreBig}>{percentage}%</div>
          <div style={styles.scoreLabel}>{score} מתוך {questions.length} נכונות</div>
          <div style={{ fontSize: '16px', color: '#718096', marginBottom: '14px' }}>זמן שנותר: {timeLeft} שניות</div>
          <div style={{ fontSize: '42px', marginBottom: '20px' }}>{percentage >= 80 ? '🏆🔥' : percentage >= 60 ? '⭐💪' : '📚🎯'}</div>
          <p style={{ fontSize: '18px', color: '#4a5568', marginBottom: '28px' }}>{percentage >= 80 ? 'אלוף!' : percentage >= 60 ? 'יפה!' : 'נסה שוב!'}</p>
          <button style={styles.button('primary')} onClick={() => onComplete(Math.ceil(score / 3))}>חזרה לתפריט</button>
        </div>
      </div>
    );
  }
  
  const currentQ = questions[step];
  
  const renderQuestion = () => {
    if (currentQ.type === 'sound') {
      const item = allSoundWords.find(w => w.word === currentQ.word);
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={styles.iconContainer}>{item ? <Icon name={item.icon} size={64} /> : <span style={{ fontSize: '48px' }}>🔊</span>}</div>
          <div style={{ fontSize: '24px', fontWeight: '700', marginBottom: '18px' }}>{item?.hebrew || currentQ.word}</div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, false, false)} onClick={() => handleSelect(opt)}>{opt}</button>
            ))}
          </div>
        </div>
      );
    }
    if (currentQ.type === 'sentence') {
      const parts = currentQ.sentence.split('___');
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '22px', marginBottom: '18px' }}>{parts[0]}<span style={{ color: '#667eea' }}>___</span>{parts[1]}</div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, false, false)} onClick={() => handleSelect(opt)}>{opt}</button>
            ))}
          </div>
        </div>
      );
    }
    if (currentQ.type === 'sort') {
      const labels = { numbers: 'מספרים', days: 'ימים', food: 'אוכל' };
      return (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '26px', fontWeight: '700', marginBottom: '18px', color: '#667eea' }}>{currentQ.word}</div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {currentQ.options.map(opt => (
              <button key={opt} style={styles.optionButton(selected === opt, false, false)} onClick={() => handleSelect(opt)}>{labels[opt]}</button>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '20px', fontWeight: '600', marginBottom: '18px' }}>{currentQ.question}</div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button style={styles.yesNoButton(selected === true, true, false, false)} onClick={() => handleSelect(true)}>Yes</button>
          <button style={styles.yesNoButton(selected === false, false, false, false)} onClick={() => handleSelect(false)}>No</button>
        </div>
      </div>
    );
  };
  
  return (
    <div style={styles.card}>
      <Header title="מבחן 3: אתגר" currentStep={step} totalSteps={questions.length} stars={0} />
      <div style={styles.timerBar(100)}><div style={styles.timerFill((timeLeft / 90) * 100)} /></div>
      <p style={{ textAlign: 'center', color: '#718096', marginBottom: '18px' }}>נותרו {timeLeft} שניות</p>
      {renderQuestion()}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
        <button style={styles.button('secondary')} onClick={onBack}>← יציאה</button>
        <button style={styles.button('primary', selected === null)} onClick={handleNext} disabled={selected === null}>{step < questions.length - 1 ? 'הבא →' : 'סיום'}</button>
      </div>
    </div>
  );
};

// ============================================
// MAIN APP
// ============================================

const MainMenu = ({ onSelect, moduleStars }) => {
  const modules = [
    { id: 'sounds', name: 'צלילים', desc: 'SH / CH / TH', icon: '🔊' },
    { id: 'sorting', name: 'מיון מילים', desc: 'מספרים, ימים, אוכל', icon: '📦' },
    { id: 'sentences', name: 'השלמת משפטים', desc: 'בחר מילה נכונה', icon: '✏️' },
    { id: 'reading', name: 'הבנת הנקרא', desc: 'קרא וענה', icon: '📖' },
    { id: 'pictures', name: 'משפטים לפי תמונה', desc: 'I see...', icon: '🖼️' },
  ];
  
  const tests = [
    { id: 'test1', name: 'מבחן בסיסי', desc: '8 שאלות', icon: '📝' },
    { id: 'test2', name: 'מבחן יישומי', desc: 'שילוב נושאים', icon: '🧠' },
    { id: 'test3', name: 'מבחן אתגר', desc: 'מהיר!', icon: '🚀' },
  ];
  
  return (
    <div style={styles.card}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748', marginBottom: '6px' }}>לומדים אנגלית! 🎓</h1>
        <p style={{ fontSize: '16px', color: '#718096' }}>בחר מודול או מבחן</p>
      </div>
      <h2 style={{ fontSize: '20px', color: '#4a5568', marginBottom: '14px' }}>📚 מודולי לימוד</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px', marginBottom: '28px' }}>
        {modules.map(m => (
          <div key={m.id} style={styles.moduleCard(false)} onClick={() => onSelect(m.id)}>
            <div style={{ fontSize: '36px', marginBottom: '10px' }}>{m.icon}</div>
            <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>{m.name}</div>
            <div style={{ fontSize: '12px', color: '#718096', marginBottom: '6px' }}>{m.desc}</div>
            <div style={{ fontSize: '14px' }}>{'⭐'.repeat(moduleStars[m.id] || 0)}{'☆'.repeat(5 - (moduleStars[m.id] || 0))}</div>
          </div>
        ))}
      </div>
      <h2 style={{ fontSize: '20px', color: '#4a5568', marginBottom: '14px' }}>🎯 מבחנים</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px' }}>
        {tests.map(t => (
          <div key={t.id} style={styles.moduleCard(false)} onClick={() => onSelect(t.id)}>
            <div style={{ fontSize: '36px', marginBottom: '10px' }}>{t.icon}</div>
            <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>{t.name}</div>
            <div style={{ fontSize: '12px', color: '#718096' }}>{t.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function EnglishLearningApp() {
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [moduleStars, setModuleStars] = useState({});
  
  const handleModuleComplete = (moduleId, stars) => {
    setModuleStars(prev => ({ ...prev, [moduleId]: Math.max(prev[moduleId] || 0, stars) }));
    setCurrentScreen('menu');
  };
  
  const renderScreen = () => {
    switch (currentScreen) {
      case 'menu': return <MainMenu onSelect={setCurrentScreen} moduleStars={moduleStars} />;
      case 'sounds': return <SoundsModule onComplete={(s) => handleModuleComplete('sounds', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'sorting': return <SortingModule onComplete={(s) => handleModuleComplete('sorting', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'sentences': return <SentenceModule onComplete={(s) => handleModuleComplete('sentences', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'reading': return <ReadingModule onComplete={(s) => handleModuleComplete('reading', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'pictures': return <PictureSentenceModule onComplete={(s) => handleModuleComplete('pictures', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'test1': return <Test1Basic onComplete={(s) => handleModuleComplete('test1', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'test2': return <Test2Applied onComplete={(s) => handleModuleComplete('test2', s)} onBack={() => setCurrentScreen('menu')} />;
      case 'test3': return <Test3Challenge onComplete={(s) => handleModuleComplete('test3', s)} onBack={() => setCurrentScreen('menu')} />;
      default: return <MainMenu onSelect={setCurrentScreen} moduleStars={moduleStars} />;
    }
  };
  
  return <div style={styles.container}>{renderScreen()}</div>;
}
