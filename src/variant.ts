export const title = 'Latijnse VVordle'
export const mark = 'VERBA'
export const language = 'la'
export const dictionary = 'la'
export const host = 'latijnwordle.netlify.app'
export const normalize = (value: string) => value.toLowerCase()
export const encode = (value: string) => btoa(value)
export const alphabet = /^[a-z]$/
export const hint = 'Gebruik de letters A tot Z op je toetsenbord of op het scherm.'
export const shortGuess = 'Litterae non sufficiunt · Vul vijf letters in.'
export const unknown = 'Non in glossario · Onbekend woord.'
export const victory = 'Victoria! Gewonnen!'
