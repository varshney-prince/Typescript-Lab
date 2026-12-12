import ts from 'typescript';

export interface TranspileDiagnostic {
  message: string;
  line?: number;
  column?: number;
}

export interface TranspileResult {
  ok: boolean;
  js: string;
  diagnostics: TranspileDiagnostic[];
}

/**
 * Transpile a TypeScript snippet to runnable JavaScript using the TypeScript
 * compiler that ships in the browser bundle (JS-based compiler, v6).
 */
export function transpileTypeScript(source: string): TranspileResult {
  const result = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.None,
      strict: false,
      removeComments: false,
      sourceMap: false,
      inlineSourceMap: false,
      ignoreDeprecations: '6.0',
    },
    reportDiagnostics: true,
    fileName: 'snippet.ts',
  });

  // Only surface diagnostics that point at the user's source. Option-level
  // diagnostics (which have no file) are not useful to a learner running a
  // snippet and should never block execution.
  const errors = (result.diagnostics ?? []).filter(
    (diagnostic) =>
      diagnostic.category === ts.DiagnosticCategory.Error &&
      diagnostic.file !== undefined &&
      diagnostic.start !== undefined,
  );

  const diagnostics: TranspileDiagnostic[] = errors.map((diagnostic) => {
    const base = {
      message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
    };
    if (diagnostic.file && diagnostic.start !== undefined) {
      const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
      return { ...base, line: line + 1, column: character + 1 };
    }
    return base;
  });

  return {
    ok: diagnostics.length === 0,
    js: result.outputText,
    diagnostics,
  };
}
