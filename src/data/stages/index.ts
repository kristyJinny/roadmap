import type { Stage } from '@/types/roadmap';
import { stage01 } from './01-html';
import { stage02 } from './02-css';
import { stage03 } from './03-javascript';
import { stage04 } from './04-async-dom';
import { stage05 } from './05-react-basic';
import { stage06 } from './06-react-advanced';
import { stage07 } from './07-production';

export const stages: Stage[] = [stage01, stage02, stage03, stage04, stage05, stage06, stage07];

export const getStageById = (id: number) => stages.find((stage) => stage.id === id);
