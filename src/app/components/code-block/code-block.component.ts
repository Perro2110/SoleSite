import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-code-block',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="code-panel">
      <div class="code-header" *ngIf="language">
        <span class="lang-label">{{ language | uppercase }}</span>
      </div>
      <pre><code>{{ code }}</code></pre>
    </div>
  `,
  styles: [`
    .code-panel {
      background-color: #1e1e1e;
      border-radius: 4px;
      margin-bottom: 2em;
      overflow: hidden;
      border: 1px solid #333;
    }
    .code-header {
      background-color: #2d2d2d;
      padding: 0.5em 1em;
      border-bottom: 1px solid #333;
    }
    .lang-label {
      color: #9cdcfe;
      font-size: 0.8em;
      font-weight: bold;
      font-family: monospace;
    }
    pre {
      margin: 0;
      padding: 1em;
      overflow-x: auto;
    }
    code {
      color: #d4d4d4;
      font-family: Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace;
      font-size: 0.9em;
      line-height: 1.5;
    }
  `]
})
export class CodeBlockComponent {
  @Input() language: string = '';
  @Input() code: string = '';
}
