import { INITIAL_PROJECTS } from '../mocks/mockData';
import type { ProjectItem } from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProjects(): Promise<ProjectItem[]> {
  await delay(400);
  return [...INITIAL_PROJECTS];
}