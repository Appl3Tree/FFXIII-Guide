// Lightweight ID-only index for header progress telemetry & lazy-loaded chunk splitting.
import type { PlaystyleMode } from '../types/guide';
export const ALL_WALKTHROUGH_IDS: string[] = ["ch01-cp-01","ch01-cp-02","ch01-cp-03","ch01-cp-04","ch02-cp-01","ch02-cp-02","ch02-cp-03","ch03-cp-01","ch03-cp-02","ch03-cp-03","ch03-cp-04","ch04-cp-01","ch04-cp-02","ch04-cp-03","ch04-cp-04","ch05-cp-01","ch05-cp-02","ch05-cp-03","ch06-cp-01","ch06-cp-02","ch06-cp-03","ch06-cp-04","ch07-cp-01","ch07-cp-02","ch07-cp-03","ch08-cp-01","ch08-cp-02","ch09-cp-01","ch09-cp-02","ch09-cp-03","ch10-cp-01","ch10-cp-02","ch10-cp-03","ch11-cp-01","ch11-cp-02","ch11-cp-03","ch11-cp-04","ch11-cp-05","ch12-cp-01","ch12-cp-02","ch12-cp-03","ch13-cp-01","ch13-cp-02","ch13-cp-03","ch13-cp-04"];
export const ALL_MISSABLE_CHECKPOINT_IDS: string[] = ["ch01-cp-01","ch01-cp-03","ch02-cp-01","ch02-cp-02","ch03-cp-02","ch03-cp-03","ch04-cp-01","ch04-cp-03","ch04-cp-04","ch05-cp-01","ch05-cp-02","ch06-cp-01","ch06-cp-02","ch06-cp-03","ch07-cp-01","ch07-cp-02","ch08-cp-01","ch09-cp-01","ch10-cp-02","ch10-cp-03","ch11-cp-01","ch11-cp-02","ch12-cp-01","ch12-cp-02","ch13-cp-02","ch13-cp-03"];
export const ALL_SPHERE_IDS: string[] = ["sph-ch01-01","sph-ch01-02","sph-ch01-03","sph-ch01-04","sph-ch01-05","sph-ch01-06","sph-ch01-07","sph-ch01-08","sph-ch02-01","sph-ch02-02","sph-ch02-03","sph-ch02-04","sph-ch02-05","sph-ch02-06","sph-ch02-07","sph-ch02-08","sph-ch02-09","sph-ch02-10","sph-ch02-11","sph-ch03-01","sph-ch03-02","sph-ch03-03","sph-ch03-04","sph-ch03-05","sph-ch03-06","sph-ch03-07","sph-ch03-08","sph-ch03-09","sph-ch03-10","sph-ch03-11","sph-ch03-12","sph-ch03-13","sph-ch03-14","sph-ch03-15","sph-ch03-16","sph-ch03-17","sph-ch03-18","sph-ch03-19","sph-ch03-20","sph-ch03-21","sph-ch03-22","sph-ch03-23","sph-ch03-24","sph-ch03-25","sph-ch03-26","sph-ch03-27","sph-ch03-28","sph-ch03-29","sph-ch03-30","sph-ch04-01","sph-ch04-02","sph-ch04-03","sph-ch04-04","sph-ch04-05","sph-ch04-06","sph-ch04-07","sph-ch04-08","sph-ch04-09","sph-ch04-10","sph-ch04-11","sph-ch04-12","sph-ch04-13","sph-ch04-14","sph-ch04-15","sph-ch04-16","sph-ch04-17","sph-ch04-18","sph-ch04-19","sph-ch04-20","sph-ch04-21","sph-ch04-22","sph-ch05-01","sph-ch05-02","sph-ch05-03","sph-ch05-04","sph-ch05-05","sph-ch05-06","sph-ch05-07","sph-ch05-08","sph-ch05-09","sph-ch06-01","sph-ch06-02","sph-ch06-03","sph-ch06-04","sph-ch06-05","sph-ch06-06","sph-ch06-07","sph-ch06-08","sph-ch06-09","sph-ch07-01","sph-ch07-02","sph-ch07-03","sph-ch07-04","sph-ch07-05","sph-ch07-06","sph-ch07-07","sph-ch07-08","sph-ch07-09","sph-ch07-10","sph-ch07-11","sph-ch07-12","sph-ch07-13","sph-ch07-14","sph-ch07-15","sph-ch07-16","sph-ch07-17","sph-ch07-18","sph-ch07-19","sph-ch07-20","sph-ch07-21","sph-ch07-22","sph-ch07-23","sph-ch07-24","sph-ch07-25","sph-ch07-26","sph-ch07-27","sph-ch08-01","sph-ch08-02","sph-ch08-03","sph-ch08-04","sph-ch08-05","sph-ch09-01","sph-ch09-02","sph-ch09-03","sph-ch09-04","sph-ch09-05","sph-ch09-06","sph-ch09-07","sph-ch09-08","sph-ch09-09","sph-ch09-10","sph-ch09-11","sph-ch09-12","sph-ch09-13","sph-ch09-14","sph-ch09-15","sph-ch09-16","sph-ch09-17","sph-ch09-18","sph-ch09-19","sph-ch09-20","sph-ch09-21","sph-ch09-22","sph-ch09-23","sph-ch09-24","sph-ch09-25","sph-ch09-26","sph-ch09-27","sph-ch09-28","sph-ch10-01","sph-ch10-02","sph-ch10-03","sph-ch10-04","sph-ch10-05","sph-ch10-06","sph-ch10-07","sph-ch10-08","sph-ch10-09","sph-ch10-10","sph-ch10-11","sph-ch10-12","sph-ch10-13","sph-ch10-14","sph-ch10-15","sph-ch11-01","sph-ch11-02","sph-ch11-03","sph-ch11-04","sph-ch11-05","sph-ch11-06","sph-ch11-07","sph-ch11-08","sph-ch11-09","sph-ch11-10","sph-ch11-11","sph-ch11-12","sph-ch11-13","sph-ch11-14","sph-ch11-15","sph-ch11-16","sph-ch11-17","sph-ch11-18","sph-ch11-19","sph-ch11-20","sph-ch11-21","sph-ch11-22","sph-ch11-23","sph-ch11-24","sph-ch11-25","sph-ch11-26","sph-ch11-27","sph-ch11-28","sph-ch11-29","sph-ch11-30","sph-ch11-31","sph-ch11-32","sph-ch11-33","sph-ch11-34","sph-ch11-35","sph-ch11-36","sph-ch11-37","sph-ch11-38","sph-ch11-39","sph-ch11-40","sph-ch11-41","sph-ch11-42","sph-ch11-43","sph-ch11-44","sph-ch11-45","sph-ch11-46","sph-ch11-47","sph-ch11-48","sph-ch11-49","sph-ch11-50","sph-ch11-51","sph-ch11-52","sph-ch11-53","sph-ch11-54","sph-ch11-55","sph-ch11-56","sph-ch11-57","sph-ch11-58","sph-ch11-59","sph-ch11-60","sph-ch11-61","sph-ch11-62","sph-ch11-63","sph-ch11-64","sph-ch11-65","sph-ch11-66","sph-ch11-67","sph-ch11-68","sph-ch11-69","sph-ch11-70","sph-ch11-71","sph-ch11-72","sph-ch11-73","sph-ch11-74","sph-ch11-75","sph-ch11-76","sph-ch11-77","sph-ch11-78","sph-ch11-79","sph-ch11-80","sph-ch11-81","sph-ch11-82","sph-ch11-83","sph-ch11-84","sph-ch11-85","sph-ch11-86","sph-ch11-87","sph-ch11-88","sph-ch11-89","sph-ch11-90","sph-ch11-91","sph-ch11-92","sph-ch11-93","sph-ch11-94","sph-ch11-95","sph-ch11-96","sph-ch11-97","sph-ch11-98","sph-ch11-99","sph-ch11-100","sph-ch11-101","sph-ch11-102","sph-ch11-103","sph-ch11-104","sph-ch11-105","sph-ch11-106","sph-ch11-107","sph-ch11-108","sph-ch12-01","sph-ch12-02","sph-ch12-03","sph-ch12-04","sph-ch12-05","sph-ch12-06","sph-ch12-07","sph-ch12-08","sph-ch12-09","sph-ch12-10","sph-ch12-11","sph-ch12-12","sph-ch12-13","sph-ch12-14","sph-ch12-15","sph-ch12-16","sph-ch12-17","sph-ch12-18","sph-ch12-19","sph-ch13-01","sph-ch13-02","sph-ch13-03","sph-ch13-04","sph-ch13-05","sph-ch13-06","sph-ch13-07","sph-ch13-08","sph-ch13-09","sph-ch13-10","sph-ch13-11","sph-ch13-12","sph-ch13-13","sph-ch13-14","sph-ch13-15","sph-ch13-16","sph-ch13-17","sph-ch13-18","sph-ch13-19","sph-ch13-20","sph-ch13-21","sph-ch13-22","sph-ch13-23","sph-ch13-24"];
export const ALL_MISSABLE_SPHERE_IDS: string[] = ["sph-ch01-01","sph-ch01-02","sph-ch01-03","sph-ch01-04","sph-ch01-05","sph-ch01-06","sph-ch01-07","sph-ch01-08","sph-ch02-01","sph-ch02-02","sph-ch02-03","sph-ch02-04","sph-ch02-05","sph-ch02-06","sph-ch02-07","sph-ch02-08","sph-ch02-09","sph-ch02-10","sph-ch02-11","sph-ch03-01","sph-ch03-02","sph-ch03-03","sph-ch03-04","sph-ch03-05","sph-ch03-06","sph-ch03-07","sph-ch03-08","sph-ch03-09","sph-ch03-10","sph-ch03-11","sph-ch03-12","sph-ch03-13","sph-ch03-14","sph-ch03-15","sph-ch03-16","sph-ch03-17","sph-ch03-18","sph-ch03-19","sph-ch03-20","sph-ch03-21","sph-ch03-22","sph-ch03-23","sph-ch03-24","sph-ch03-25","sph-ch03-26","sph-ch03-27","sph-ch03-28","sph-ch03-29","sph-ch03-30","sph-ch04-01","sph-ch04-02","sph-ch04-03","sph-ch04-04","sph-ch04-05","sph-ch04-06","sph-ch04-07","sph-ch04-08","sph-ch04-09","sph-ch04-10","sph-ch04-11","sph-ch04-12","sph-ch04-13","sph-ch04-14","sph-ch04-15","sph-ch04-16","sph-ch04-17","sph-ch04-18","sph-ch04-19","sph-ch04-20","sph-ch04-21","sph-ch04-22","sph-ch05-01","sph-ch05-02","sph-ch05-03","sph-ch05-04","sph-ch05-05","sph-ch05-06","sph-ch05-07","sph-ch05-08","sph-ch05-09","sph-ch06-01","sph-ch06-02","sph-ch06-03","sph-ch06-04","sph-ch06-05","sph-ch06-06","sph-ch06-07","sph-ch06-08","sph-ch06-09","sph-ch07-01","sph-ch07-02","sph-ch07-03","sph-ch07-04","sph-ch07-05","sph-ch07-06","sph-ch07-07","sph-ch07-08","sph-ch07-09","sph-ch07-10","sph-ch07-11","sph-ch07-12","sph-ch07-13","sph-ch07-14","sph-ch07-15","sph-ch07-16","sph-ch07-17","sph-ch07-18","sph-ch07-19","sph-ch07-20","sph-ch07-21","sph-ch07-22","sph-ch07-23","sph-ch07-24","sph-ch07-25","sph-ch07-26","sph-ch07-27","sph-ch08-01","sph-ch08-02","sph-ch08-03","sph-ch08-04","sph-ch08-05","sph-ch09-01","sph-ch09-02","sph-ch09-03","sph-ch09-04","sph-ch09-05","sph-ch09-06","sph-ch09-07","sph-ch09-08","sph-ch09-09","sph-ch09-10","sph-ch09-11","sph-ch09-12","sph-ch09-13","sph-ch09-14","sph-ch09-15","sph-ch09-16","sph-ch09-17","sph-ch09-18","sph-ch09-19","sph-ch09-20","sph-ch09-21","sph-ch09-22","sph-ch09-23","sph-ch09-24","sph-ch09-25","sph-ch09-26","sph-ch09-27","sph-ch09-28","sph-ch10-01","sph-ch10-02","sph-ch10-03","sph-ch10-04","sph-ch10-05","sph-ch10-06","sph-ch10-07","sph-ch10-08","sph-ch10-09","sph-ch10-10","sph-ch10-11","sph-ch10-12","sph-ch10-13","sph-ch10-14","sph-ch10-15","sph-ch12-01","sph-ch12-02","sph-ch12-13","sph-ch12-14","sph-ch13-01","sph-ch13-02","sph-ch13-03","sph-ch13-04","sph-ch13-05","sph-ch13-06","sph-ch13-07","sph-ch13-08","sph-ch13-09","sph-ch13-10","sph-ch13-11","sph-ch13-12","sph-ch13-13","sph-ch13-14","sph-ch13-15","sph-ch13-16","sph-ch13-17","sph-ch13-18","sph-ch13-19","sph-ch13-20","sph-ch13-21","sph-ch13-22","sph-ch13-23"];
export const SPHERE_IDS_BY_CHAPTER: Record<string, string[]> = {"ch-01":["sph-ch01-01","sph-ch01-02","sph-ch01-03","sph-ch01-04","sph-ch01-05","sph-ch01-06","sph-ch01-07","sph-ch01-08"],"ch-02":["sph-ch02-01","sph-ch02-02","sph-ch02-03","sph-ch02-04","sph-ch02-05","sph-ch02-06","sph-ch02-07","sph-ch02-08","sph-ch02-09","sph-ch02-10","sph-ch02-11"],"ch-03":["sph-ch03-01","sph-ch03-02","sph-ch03-03","sph-ch03-04","sph-ch03-05","sph-ch03-06","sph-ch03-07","sph-ch03-08","sph-ch03-09","sph-ch03-10","sph-ch03-11","sph-ch03-12","sph-ch03-13","sph-ch03-14","sph-ch03-15","sph-ch03-16","sph-ch03-17","sph-ch03-18","sph-ch03-19","sph-ch03-20","sph-ch03-21","sph-ch03-22","sph-ch03-23","sph-ch03-24","sph-ch03-25","sph-ch03-26","sph-ch03-27","sph-ch03-28","sph-ch03-29","sph-ch03-30"],"ch-04":["sph-ch04-01","sph-ch04-02","sph-ch04-03","sph-ch04-04","sph-ch04-05","sph-ch04-06","sph-ch04-07","sph-ch04-08","sph-ch04-09","sph-ch04-10","sph-ch04-11","sph-ch04-12","sph-ch04-13","sph-ch04-14","sph-ch04-15","sph-ch04-16","sph-ch04-17","sph-ch04-18","sph-ch04-19","sph-ch04-20","sph-ch04-21","sph-ch04-22"],"ch-05":["sph-ch05-01","sph-ch05-02","sph-ch05-03","sph-ch05-04","sph-ch05-05","sph-ch05-06","sph-ch05-07","sph-ch05-08","sph-ch05-09"],"ch-06":["sph-ch06-01","sph-ch06-02","sph-ch06-03","sph-ch06-04","sph-ch06-05","sph-ch06-06","sph-ch06-07","sph-ch06-08","sph-ch06-09"],"ch-07":["sph-ch07-01","sph-ch07-02","sph-ch07-03","sph-ch07-04","sph-ch07-05","sph-ch07-06","sph-ch07-07","sph-ch07-08","sph-ch07-09","sph-ch07-10","sph-ch07-11","sph-ch07-12","sph-ch07-13","sph-ch07-14","sph-ch07-15","sph-ch07-16","sph-ch07-17","sph-ch07-18","sph-ch07-19","sph-ch07-20","sph-ch07-21","sph-ch07-22","sph-ch07-23","sph-ch07-24","sph-ch07-25","sph-ch07-26","sph-ch07-27"],"ch-08":["sph-ch08-01","sph-ch08-02","sph-ch08-03","sph-ch08-04","sph-ch08-05"],"ch-09":["sph-ch09-01","sph-ch09-02","sph-ch09-03","sph-ch09-04","sph-ch09-05","sph-ch09-06","sph-ch09-07","sph-ch09-08","sph-ch09-09","sph-ch09-10","sph-ch09-11","sph-ch09-12","sph-ch09-13","sph-ch09-14","sph-ch09-15","sph-ch09-16","sph-ch09-17","sph-ch09-18","sph-ch09-19","sph-ch09-20","sph-ch09-21","sph-ch09-22","sph-ch09-23","sph-ch09-24","sph-ch09-25","sph-ch09-26","sph-ch09-27","sph-ch09-28"],"ch-10":["sph-ch10-01","sph-ch10-02","sph-ch10-03","sph-ch10-04","sph-ch10-05","sph-ch10-06","sph-ch10-07","sph-ch10-08","sph-ch10-09","sph-ch10-10","sph-ch10-11","sph-ch10-12","sph-ch10-13","sph-ch10-14","sph-ch10-15"],"ch-11":["sph-ch11-01","sph-ch11-02","sph-ch11-03","sph-ch11-04","sph-ch11-05","sph-ch11-06","sph-ch11-07","sph-ch11-08","sph-ch11-09","sph-ch11-10","sph-ch11-11","sph-ch11-12","sph-ch11-13","sph-ch11-14","sph-ch11-15","sph-ch11-16","sph-ch11-17","sph-ch11-18","sph-ch11-19","sph-ch11-20","sph-ch11-21","sph-ch11-22","sph-ch11-23","sph-ch11-24","sph-ch11-25","sph-ch11-26","sph-ch11-27","sph-ch11-28","sph-ch11-29","sph-ch11-30","sph-ch11-31","sph-ch11-32","sph-ch11-33","sph-ch11-34","sph-ch11-35","sph-ch11-36","sph-ch11-37","sph-ch11-38","sph-ch11-39","sph-ch11-40","sph-ch11-41","sph-ch11-42","sph-ch11-43","sph-ch11-44","sph-ch11-45","sph-ch11-46","sph-ch11-47","sph-ch11-48","sph-ch11-49","sph-ch11-50","sph-ch11-51","sph-ch11-52","sph-ch11-53","sph-ch11-54","sph-ch11-55","sph-ch11-56","sph-ch11-57","sph-ch11-58","sph-ch11-59","sph-ch11-60","sph-ch11-61","sph-ch11-62","sph-ch11-63","sph-ch11-64","sph-ch11-65","sph-ch11-66","sph-ch11-67","sph-ch11-68","sph-ch11-69","sph-ch11-70","sph-ch11-71","sph-ch11-72","sph-ch11-73","sph-ch11-74","sph-ch11-75","sph-ch11-76","sph-ch11-77","sph-ch11-78","sph-ch11-79","sph-ch11-80","sph-ch11-81","sph-ch11-82","sph-ch11-83","sph-ch11-84","sph-ch11-85","sph-ch11-86","sph-ch11-87","sph-ch11-88","sph-ch11-89","sph-ch11-90","sph-ch11-91","sph-ch11-92","sph-ch11-93","sph-ch11-94","sph-ch11-95","sph-ch11-96","sph-ch11-97","sph-ch11-98","sph-ch11-99","sph-ch11-100","sph-ch11-101","sph-ch11-102","sph-ch11-103","sph-ch11-104","sph-ch11-105","sph-ch11-106","sph-ch11-107","sph-ch11-108"],"ch-12":["sph-ch12-01","sph-ch12-02","sph-ch12-03","sph-ch12-04","sph-ch12-05","sph-ch12-06","sph-ch12-07","sph-ch12-08","sph-ch12-09","sph-ch12-10","sph-ch12-11","sph-ch12-12","sph-ch12-13","sph-ch12-14","sph-ch12-15","sph-ch12-16","sph-ch12-17","sph-ch12-18","sph-ch12-19"],"ch-13":["sph-ch13-01","sph-ch13-02","sph-ch13-03","sph-ch13-04","sph-ch13-05","sph-ch13-06","sph-ch13-07","sph-ch13-08","sph-ch13-09","sph-ch13-10","sph-ch13-11","sph-ch13-12","sph-ch13-13","sph-ch13-14","sph-ch13-15","sph-ch13-16","sph-ch13-17","sph-ch13-18","sph-ch13-19","sph-ch13-20","sph-ch13-21","sph-ch13-22","sph-ch13-23","sph-ch13-24"]};
export const ALL_TREASURE_IDS_LIGHT: string[] = ["wpn-t1-lightning-blazefire-saber","wpn-t2-lightning-blazefire-saber","wpn-t1-lightning-axis-blade","wpn-t2-lightning-axis-blade","wpn-t1-lightning-edged-carbine","wpn-t2-lightning-edged-carbine","wpn-t1-lightning-lifesaber","wpn-t2-lightning-lifesaber","wpn-t1-lightning-gladius","wpn-t2-lightning-gladius","wpn-t1-lightning-organyx","wpn-t2-lightning-organyx","wpn-t1-lightning-hauteclaire","wpn-t2-lightning-hauteclaire","wpn-t1-lightning-lionheart","wpn-t2-lightning-lionheart","wpn-t1-sazh-vega-42s","wpn-t2-sazh-vega-42s","wpn-t1-sazh-spica-defenders","wpn-t2-sazh-spica-defenders","wpn-t1-sazh-deneb-duellers","wpn-t2-sazh-deneb-duellers","wpn-t1-sazh-rigels","wpn-t2-sazh-rigels","wpn-t1-sazh-aldebarans","wpn-t2-sazh-aldebarans","wpn-t1-sazh-pleiades-hi-powers","wpn-t2-sazh-pleiades-hi-powers","wpn-t1-sazh-antares-deluxes","wpn-t2-sazh-antares-deluxes","wpn-t1-sazh-procyons","wpn-t2-sazh-procyons","wpn-t1-snow-wild-bear","wpn-t2-snow-wild-bear","wpn-t1-snow-paladin","wpn-t2-snow-paladin","wpn-t1-snow-rebel-heart","wpn-t2-snow-rebel-heart","wpn-t1-snow-power-circle","wpn-t2-snow-power-circle","wpn-t1-snow-feymark","wpn-t2-snow-feymark","wpn-t1-snow-sacrificial-circle","wpn-t2-snow-sacrificial-circle","wpn-t1-snow-unsetting-sun","wpn-t2-snow-unsetting-sun","wpn-t1-snow-umbra","wpn-t2-snow-umbra","wpn-t1-hope-airwing","wpn-t2-hope-airwing","wpn-t1-hope-hawkeye","wpn-t2-hope-hawkeye","wpn-t1-hope-otshirvani","wpn-t2-hope-otshirvani","wpn-t1-hope-ninurta","wpn-t2-hope-ninurta","wpn-t1-hope-vidofnir","wpn-t2-hope-vidofnir","wpn-t1-hope-simurgh","wpn-t2-hope-simurgh","wpn-t1-hope-malphas","wpn-t2-hope-malphas","wpn-t1-hope-alicanto","wpn-t2-hope-alicanto","wpn-t1-vanille-binding-rod","wpn-t2-vanille-binding-rod","wpn-t1-vanille-tigerclaw","wpn-t2-vanille-tigerclaw","wpn-t1-vanille-healers-staff","wpn-t2-vanille-healers-staff","wpn-t1-vanille-pearlwing-staff","wpn-t2-vanille-pearlwing-staff","wpn-t1-vanille-rod-of-thorns","wpn-t2-vanille-rod-of-thorns","wpn-t1-vanille-mistilteinn","wpn-t2-vanille-mistilteinn","wpn-t1-vanille-belladonna-wand","wpn-t2-vanille-belladonna-wand","wpn-t1-vanille-heavenly-axis","wpn-t2-vanille-heavenly-axis","wpn-t1-fang-bladed-lance","wpn-t2-fang-bladed-lance","wpn-t1-fang-dragoon-lance","wpn-t2-fang-dragoon-lance","wpn-t1-fang-partisan","wpn-t2-fang-partisan","wpn-t1-fang-shamanic-spear","wpn-t2-fang-shamanic-spear","wpn-t1-fang-punisher","wpn-t2-fang-punisher","wpn-t1-fang-pandoran-spear","wpn-t2-fang-pandoran-spear","wpn-t1-fang-taming-pole","wpn-t2-fang-taming-pole","wpn-t1-fang-gae-bolg","wpn-t2-fang-gae-bolg","wpn-t3-lightning","wpn-t3-sazh","wpn-t3-snow","wpn-t3-hope","wpn-t3-vanille","wpn-t3-fang","acc-ember-ring","acc-blaze-ring","acc-salamandrine-ring","acc-frost-ring","acc-icicle-ring","acc-boreal-ring","acc-spark-ring","acc-fulmen-ring","acc-raijin-ring","acc-aqua-ring","acc-riptide-ring","acc-nereid-ring","acc-zephyr-ring","acc-gale-ring","acc-sylphid-ring","acc-clay-ring","acc-siltstone-ring","acc-gaian-ring","acc-fire-charm","acc-ice-charm","acc-lightning-charm","acc-water-charm","acc-wind-charm","acc-earth-charm","acc-twenty-sided-die","acc-gold-watch","acc-champions-badge","acc-survivalist-catalog","acc-collector-catalog","acc-connoisseur-catalog","acc-hunters-friend","acc-speed-sash","acc-energy-sash","acc-whistlewind-scarf","acc-aurora-scarf","acc-nimbletoe-boots","acc-doctors-code","acc-growth-egg","acc-genji-glove","acc-entite-ring","acc-goddesss-favor","acc-ribbon","acc-super-ribbon","acc-iron-bangle","acc-silver-bangle","acc-tungsten-bangle","acc-titanium-bangle","acc-gold-bangle","acc-mythril-bangle","acc-platinum-bangle","acc-diamond-bangle","acc-adamant-bangle","acc-wurtzite-bangle","acc-power-wristband","acc-brawlers-wristband","acc-warriors-wristband","acc-power-glove","acc-kaiser-knuckles","acc-magicians-mark","acc-shamans-mark","acc-sorcerers-mark","acc-weirding-glyph","acc-magistral-crest","acc-black-belt","acc-generals-belt","acc-champions-belt","acc-rune-bracelet","acc-witchs-bracelet","acc-maguss-bracelet","acc-royal-armlet","acc-imperial-armlet","acc-giants-glove","acc-warlords-glove","acc-glass-buckle","acc-tektite-buckle","acc-metal-armband","acc-ceramic-armband","acc-serenity-sachet","acc-safeguard-sachet","acc-glass-orb","acc-dragonfly-orb","acc-star-pendant","acc-starfall-pendant","acc-pearl-necklace","acc-gemstone-necklace","acc-warding-talisman","acc-hexbane-talisman","acc-pain-dampener","acc-pain-deflector","acc-white-cape","acc-effulgent-cape","acc-rainbow-anklet","acc-moonbow-anklet","acc-cherubs-crown","acc-seraphs-crown","acc-guardian-amulet","acc-shield-talisman","acc-auric-amulet","acc-soulfont-talisman","acc-watchmans-amulet","acc-shrouding-talisman","acc-heros-amulet","acc-morale-talisman","acc-saints-amulet","acc-blessed-talisman","acc-zealots-amulet","acc-battle-talisman","acc-flamebane-brooch","acc-flameshield-earring","acc-frostbane-brooch","acc-frostshield-earring","acc-sparkbane-brooch","acc-sparkshield-earring","acc-aquabane-brooch","acc-aquashield-earring","acc-hermes-sandals","acc-sprint-shoes","acc-tetradic-crown","acc-tetradic-tiara"];
export const ALL_BHAKTI_IDS: string[] = ["bhakti-part-01","bhakti-part-02","bhakti-part-03","bhakti-part-04","bhakti-part-05","bhakti-inspect"];
export const ALL_MISSION_IDS: string[] = ["mission-01","mission-02","mission-03","mission-04","mission-05","mission-06","mission-07","mission-08","mission-09","mission-10","mission-11","mission-12","mission-13","mission-14","mission-15","mission-16","mission-17","mission-18","mission-19","mission-20","mission-21","mission-22","mission-23","mission-24","mission-25","mission-26","mission-27","mission-28","mission-29","mission-30","mission-31","mission-32","mission-33","mission-34","mission-35","mission-36","mission-37","mission-38","mission-39","mission-40","mission-41","mission-42","mission-43","mission-44","mission-45","mission-46","mission-47","mission-48","mission-49","mission-50","mission-51","mission-52","mission-53","mission-54","mission-55","mission-56","mission-57","mission-58","mission-59","mission-60","mission-61","mission-62","mission-63","mission-64"];
export const ALL_ENEMY_INTEL_IDS_LIGHT: string[] = ["intel-001","intel-002","intel-003","intel-004","intel-005","intel-006","intel-007","intel-008","intel-009","intel-010","intel-011","intel-012","intel-013","intel-014","intel-015","intel-016","intel-017","intel-018","intel-019","intel-020","intel-021","intel-022","intel-023","intel-024","intel-025","intel-026","intel-027","intel-028","intel-029","intel-030","intel-031","intel-032","intel-033","intel-034","intel-035","intel-036","intel-037","intel-038","intel-039","intel-040","intel-041","intel-042","intel-043","intel-044","intel-045","intel-046","intel-047","intel-048","intel-049","intel-050","intel-051","intel-052","intel-053","intel-054","intel-055","intel-056","intel-057","intel-058","intel-059","intel-060","intel-061","intel-062","intel-063","intel-064","intel-065","intel-066","intel-067","intel-068","intel-069","intel-070","intel-071","intel-072","intel-073","intel-074","intel-075","intel-076","intel-077","intel-078","intel-079","intel-080","intel-081","intel-082","intel-083","intel-084","intel-085","intel-086","intel-087","intel-088","intel-089","intel-090","intel-091","intel-092","intel-093","intel-094","intel-095","intel-096","intel-097","intel-098","intel-099","intel-100","intel-101","intel-102","intel-103","intel-104","intel-105","intel-106","intel-107","intel-108","intel-109","intel-110","intel-111","intel-112","intel-113","intel-114","intel-115","intel-116","intel-117","intel-118","intel-119","intel-120","intel-121","intel-122","intel-123","intel-124","intel-125","intel-126","intel-127","intel-128","intel-129","intel-130","intel-131","intel-132","intel-133","intel-134","intel-135","intel-136","intel-137","intel-138","intel-139","intel-140","intel-141","intel-142","intel-143","intel-144","intel-145","intel-146","intel-147","intel-148","intel-149","intel-150","intel-151","intel-152","intel-153","intel-154","intel-155","intel-156","intel-157","intel-158","intel-159","intel-160","intel-161","intel-162","intel-163","intel-164","intel-165","intel-166","intel-167","intel-168","intel-169","intel-170","intel-171","intel-172","intel-173","intel-174","intel-175","intel-176","intel-177","intel-178","intel-179","intel-180","intel-181","intel-182","intel-183","intel-184","intel-185","intel-186","intel-187","intel-188","intel-189","intel-190","intel-191","intel-192","intel-193","intel-194","intel-195","intel-196","intel-197","intel-198","intel-199","intel-200","intel-201","intel-202","intel-203","intel-204","intel-205","intel-206","intel-207","intel-208","intel-209","intel-210","intel-211","intel-212","intel-213","intel-214","intel-215","intel-216","intel-217","intel-218","intel-219","intel-220","intel-221","intel-222","intel-223","intel-224","intel-225","intel-226","intel-227","intel-228","intel-229","intel-230","intel-231","intel-232","intel-233","intel-234","intel-235","intel-236","intel-237","intel-238"];
export const ALL_MISSABLE_INTEL_IDS: string[] = ["intel-001","intel-002","intel-003","intel-004","intel-005","intel-006","intel-007","intel-008","intel-009","intel-010","intel-011","intel-013","intel-014","intel-016","intel-017","intel-018","intel-019","intel-021","intel-022","intel-023","intel-024","intel-025","intel-026","intel-027","intel-028","intel-030","intel-031","intel-032","intel-034","intel-035","intel-036","intel-037","intel-038","intel-039","intel-040","intel-041","intel-042","intel-043","intel-044","intel-045","intel-046","intel-047","intel-048","intel-049","intel-050","intel-051","intel-052","intel-053","intel-054","intel-056","intel-057","intel-058","intel-059","intel-060","intel-061","intel-062","intel-063","intel-064","intel-065","intel-066","intel-067","intel-069","intel-070","intel-071","intel-072","intel-073","intel-074","intel-076","intel-077","intel-078","intel-079","intel-080","intel-081","intel-088","intel-089","intel-090","intel-091","intel-094","intel-095","intel-096","intel-097","intel-102","intel-103","intel-105","intel-109","intel-112","intel-115","intel-116","intel-119","intel-123","intel-124","intel-125","intel-126","intel-144","intel-146","intel-147","intel-150","intel-151","intel-162","intel-174","intel-175","intel-183","intel-184","intel-187","intel-188","intel-189","intel-190","intel-192","intel-194","intel-195","intel-200","intel-216","intel-218","intel-219","intel-220","intel-221","intel-222","intel-223","intel-224","intel-225","intel-226","intel-227","intel-231","intel-232","intel-233","intel-234","intel-235","intel-236","intel-237","intel-238"];
export const ALL_ANALECT_IDS_LIGHT: string[] = ["analect-01","analect-02","analect-03","analect-04","analect-05","analect-06","analect-07","analect-08","analect-09","analect-10","analect-11","analect-12","analect-13"];
export const ALL_ACHIEVEMENT_IDS: string[] = ["ach-instrument-of-fate","ach-instrument-of-dissent","ach-instrument-of-tragedy","ach-instrument-of-flight","ach-instrument-of-vengeance","ach-instrument-of-survival","ach-instrument-of-rebellion","ach-instrument-of-shame","ach-instrument-of-wrath","ach-instrument-of-truth","ach-instrument-of-hope","ach-instrument-of-faith","ach-instrument-of-change","ach-pulsian-pioneer","ach-gysahl-wreath","ach-kelgers-cup","ach-xezats-chalice","ach-exorcist","ach-floraphobe","ach-natural-selector","ach-dorganns-trophy","ach-galufs-grail","ach-lcie-paragon","ach-commandos-seal","ach-ravagers-seal","ach-sentinels-seal","ach-saboteurs-seal","ach-synergists-seal","ach-medics-seal","ach-limit-breaker","ach-adamant-will","ach-masters-seal","ach-treasure-hunter","ach-loremaster","ach-superstar","ach-ultimate-hero"];
export const STORY_KEY_SPHERE_IDS: readonly string[] = [
  'sph-ch02-06',
  'sph-ch03-25',
  'sph-ch04-07',
  'sph-ch04-11',
  'sph-ch04-13',
  'sph-ch04-17',
  'sph-ch06-04',
  'sph-ch06-09',
  'sph-ch07-07',
  'sph-ch09-06',
  'sph-ch09-20',
  'sph-ch12-01',
  'sph-ch12-08',
  'sph-ch13-12',
  'sph-ch13-21',
];
export const STORY_KEY_SPHERE_SET: ReadonlySet<string> = new Set(STORY_KEY_SPHERE_IDS);
export const MISSABLE_SPHERE_SET: ReadonlySet<string> = new Set(ALL_MISSABLE_SPHERE_IDS);
export const PLATINUM_INTEL_TARGET = 100;

export function missionClearKey(missionNumber: number): string {
  return `mission-clear-${String(missionNumber).padStart(2, '0')}`;
}

export function missionFiveStarKey(missionNumber: number): string {
  return `mission-${String(missionNumber).padStart(2, '0')}`;
}

export const ALL_TRACKABLE_IDS_LIGHT: string[] = [
  ...ALL_WALKTHROUGH_IDS,
  ...ALL_SPHERE_IDS,
  ...ALL_TREASURE_IDS_LIGHT,
  ...ALL_BHAKTI_IDS,
  ...ALL_MISSION_IDS,
  ...ALL_ENEMY_INTEL_IDS_LIGHT,
  ...ALL_ANALECT_IDS_LIGHT,
  ...ALL_ACHIEVEMENT_IDS,
];

export interface ProgressSummary {
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
  walkthroughDone: number;
  walkthroughTotal: number;
  spheresDone: number;
  spheresTotal: number;
  treasureDone: number;
  treasureTotal: number;
  missionsDone: number;
  missionsTotal: number;
  intelDone: number;
  intelTotal: number;
  analectsDone: number;
  analectsTotal: number;
  achievementsDone: number;
  achievementsTotal: number;
  missablesRemaining: number;
  missableSpheresRemaining: number;
  missableIntelRemaining: number;
}

function countChecked(ids: readonly string[], checked: Record<string, true>): number {
  let n = 0;
  for (const id of ids) {
    if (Object.prototype.hasOwnProperty.call(checked, id)) n += 1;
  }
  return n;
}

export function getProgressSummary(
  checked: Record<string, true>,
  playstyle: PlaystyleMode = '100%',
): ProgressSummary {
  const walkthroughDone = countChecked(ALL_WALKTHROUGH_IDS, checked);
  const sphereIds = playstyle === '100%' ? ALL_SPHERE_IDS : STORY_KEY_SPHERE_IDS;
  const spheresDone = countChecked(sphereIds, checked);
  const treasureDone = countChecked(ALL_TREASURE_IDS_LIGHT, checked);
  const bhaktiDone = countChecked(ALL_BHAKTI_IDS, checked);
  const missionsDone = countChecked(ALL_MISSION_IDS, checked);
  const intelDone = countChecked(ALL_ENEMY_INTEL_IDS_LIGHT, checked);
  const analectsDone = countChecked(ALL_ANALECT_IDS_LIGHT, checked);
  const achievementsDone = countChecked(ALL_ACHIEVEMENT_IDS, checked);
  // The PS3 Platinum is automatically awarded for the other trophies and is unavailable on Xbox/PC.
  const sharedAwardsDone = achievementsDone - Number(Object.hasOwn(checked, 'ach-ultimate-hero'));
  const missablesDone = countChecked(ALL_MISSABLE_CHECKPOINT_IDS, checked);
  const missableSpheresDone = countChecked(ALL_MISSABLE_SPHERE_IDS, checked);
  const missableIntelDone = countChecked(ALL_MISSABLE_INTEL_IDS, checked);

  let overallDone: number;
  let overallTotal: number;
  let visibleIntelDone = intelDone;
  let visibleIntelTotal = ALL_ENEMY_INTEL_IDS_LIGHT.length;

  if (playstyle === 'story') {
    overallDone = walkthroughDone + spheresDone;
    overallTotal = ALL_WALKTHROUGH_IDS.length + sphereIds.length;
    visibleIntelDone = 0;
    visibleIntelTotal = 0;
  } else if (playstyle === 'platinum') {
    visibleIntelDone = Math.min(intelDone, PLATINUM_INTEL_TARGET);
    visibleIntelTotal = PLATINUM_INTEL_TARGET;
    overallDone =
      walkthroughDone +
      treasureDone +
      bhaktiDone +
      missionsDone +
      sharedAwardsDone +
      visibleIntelDone;
    overallTotal =
      ALL_WALKTHROUGH_IDS.length +
      ALL_TREASURE_IDS_LIGHT.length +
      ALL_BHAKTI_IDS.length +
      ALL_MISSION_IDS.length +
      (ALL_ACHIEVEMENT_IDS.length - 1) +
      PLATINUM_INTEL_TARGET;
  } else {
    overallDone =
      walkthroughDone +
      spheresDone +
      treasureDone +
      missionsDone +
      intelDone +
      analectsDone +
      sharedAwardsDone +
      bhaktiDone;
    overallTotal = ALL_TRACKABLE_IDS_LIGHT.length - 1;
  }

  return {
    overallDone,
    overallTotal,
    overallPercent: overallTotal > 0 ? (overallDone / overallTotal) * 100 : 0,
    walkthroughDone,
    walkthroughTotal: ALL_WALKTHROUGH_IDS.length,
    spheresDone,
    spheresTotal: sphereIds.length,
    treasureDone,
    treasureTotal: ALL_TREASURE_IDS_LIGHT.length,
    missionsDone,
    missionsTotal: ALL_MISSION_IDS.length,
    intelDone: visibleIntelDone,
    intelTotal: visibleIntelTotal,
    analectsDone,
    analectsTotal: ALL_ANALECT_IDS_LIGHT.length,
    achievementsDone,
    achievementsTotal: ALL_ACHIEVEMENT_IDS.length,
    missablesRemaining: ALL_MISSABLE_CHECKPOINT_IDS.length - missablesDone,
    missableSpheresRemaining: ALL_MISSABLE_SPHERE_IDS.length - missableSpheresDone,
    missableIntelRemaining: ALL_MISSABLE_INTEL_IDS.length - missableIntelDone,
  };
}
