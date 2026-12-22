export const title = 'Latijnse VVordle'
export const mark = 'VERBA'
export const language = 'la'
export const dictionary = 'la'
export const host = 'latijnwordle.netlify.app'
export const normalize = (value: string) => value.toLowerCase()
export const encode = (value: string) => btoa(value)
export const alphabet = /^[a-z]$/
export const hint = 'Gebruik de letters A tot Z op je toetsenbord of op het scherm.'
export const shortGuess = { lead: 'Litterae non sufficiunt', text: 'Vul vijf letters in.' }
export const unknown = { lead: 'Non in glossario', text: 'Onbekend woord.' }
export const victory = { lead: 'Victoria!', text: 'Gewonnen!' }
export const wrongKey = { lead: '', text: 'Gebruik de letters A tot Z.' }
