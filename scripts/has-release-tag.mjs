// Sale con 0 si la rama ya alcanza un tag de versión. Sin ninguno, semantic-release publicaría 1.0.0:
// la primera versión del paquete (0.1.0, la que fija el shell) se publica a mano (ver README, "Publicación").
import { execFileSync } from 'node:child_process';

const tags = execFileSync('git', ['tag', '--merged', 'HEAD', '--list', 'v[0-9]*'], {
  encoding: 'utf8',
}).trim();

process.exit(tags === '' ? 1 : 0);
