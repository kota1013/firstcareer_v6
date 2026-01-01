'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DiagnosisResult, MatchLabel } from '@/types';

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('diagnosisResult');
    if (!stored) {
      router.push('/diagnosis');
      return;
    }
    setResult(JSON.parse(stored));
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const getLabelColor = (label: MatchLabel) => {
    switch (label) {
      case '成立':
        return 'bg-emerald-500';
      case '努力が必要':
        return 'bg-amber-500';
      case '消耗リスク高':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getLabelIcon = (label: MatchLabel) => {
    switch (label) {
      case '成立':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        );
      case '努力が必要':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        );
      case '消耗リスク高':
        return (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">ファーストキャリア診断</span>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        {/* タイトル */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            診断完了
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            あなたの診断結果
          </h1>
          <p className="text-lg text-gray-600">
            以下の結果を参考に、自分に合ったキャリアを探してみましょう
          </p>
        </div>

        {/* 重要な注意書き */}
        <div className="alert alert-warning mb-10">
          <div className="flex gap-3">
            <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold text-amber-900 mb-2">📌 大切なこと</p>
              <p className="text-sm leading-relaxed text-amber-900">
                これは才能判定ではなく、<strong>「消耗しやすさ」の傾向</strong>です。<br />
                役割や環境で変わります。可能性を狭めずに参考にしてください。
              </p>
            </div>
          </div>
        </div>

        {/* 優先事項の警告 */}
        {result.warnings.length > 0 && (
          <div className="alert alert-info mb-10">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <div className="flex-1">
                <p className="font-bold text-blue-900 mb-2">💡 あなたの優先事項に基づくアドバイス</p>
                <ul className="text-sm space-y-1">
                  {result.warnings.map((warning, idx) => (
                    <li key={idx} className="text-blue-900">• {warning}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* クラスターカード */}
        <div className="card-elevated p-8 mb-12">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="badge badge-info mb-3">あなたのタイプ</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {result.cluster.name}
              </h2>
              <p className="text-lg text-gray-600">
                {result.cluster.oneLiner}
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 p-6 rounded-xl">
              <h3 className="font-bold text-emerald-900 mb-3 flex items-center gap-2 text-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                強み
              </h3>
              <ul className="space-y-2">
                {result.cluster.strengths.map((s, idx) => (
                  <li key={idx} className="text-emerald-900 flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl">
              <h3 className="font-bold text-orange-900 mb-3 flex items-center gap-2 text-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                消耗しやすい状況
              </h3>
              <ul className="space-y-2">
                {result.cluster.drains.map((d, idx) => (
                  <li key={idx} className="text-orange-900 flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* デバッグトグル */}
        <div className="mb-6 text-center">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="text-sm text-gray-400 hover:text-gray-600 underline"
          >
            {showDebug ? '📊 変数を非表示' : '📊 変数を表示（開発用）'}
          </button>
        </div>

        {showDebug && (
          <div className="card p-6 mb-10 bg-gray-50">
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              8変数スコア
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm font-mono">
              {Object.entries(result.userVars).map(([key, value]) => (
                <div key={key} className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="text-gray-600">{key}</div>
                  <div className="text-xl font-bold text-blue-600">{value.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 職業候補 */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <svg className="w-9 h-9 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            あなたに合う職業候補
          </h2>

          <div className="space-y-6">
            {result.matches.map((match, idx) => (
              <div key={idx} className="card-elevated p-6 sm:p-8 hover:shadow-2xl transition-shadow duration-300">
                {/* ヘッダー */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                      {match.job.name}
                    </h3>
                    <p className="text-gray-600 text-lg">{match.job.shortDesc}</p>
                  </div>
                  <div className={`${getLabelColor(match.label)} px-4 py-2 rounded-xl text-white font-bold text-sm flex items-center gap-2 shadow-md ml-4`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {getLabelIcon(match.label)}
                    </svg>
                    {match.label}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* 合う理由 */}
                  <div className="bg-emerald-50 p-4 rounded-xl">
                    <h4 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      合う理由
                    </h4>
                    <ul className="space-y-2">
                      {match.reasons.map((reason, ridx) => (
                        <li key={ridx} className="text-emerald-900 text-sm flex items-start gap-2">
                          <span className="text-emerald-600">•</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 注意点 */}
                  {match.warnings.length > 0 ? (
                    <div className="bg-amber-50 p-4 rounded-xl">
                      <h4 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        注意点
                      </h4>
                      <ul className="space-y-2">
                        {match.warnings.map((warning, widx) => (
                          <li key={widx} className="text-amber-900 text-sm flex items-start gap-2">
                            <span className="text-amber-600">•</span>
                            <span>{warning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="bg-blue-50 p-4 rounded-xl">
                      <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        特記事項
                      </h4>
                      <p className="text-blue-900 text-sm">
                        優先事項との大きな衝突はありません
                      </p>
                    </div>
                  )}
                </div>

                {/* 向いてる役割 */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl mb-6">
                  <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    特に向いてる役割
                  </h4>
                  <p className="text-gray-900 font-semibold">
                    {match.suggestedRole}
                  </p>
                </div>

                {/* 詳細ボタン */}
                <Link
                  href={`/jobs/${match.job.id}`}
                  className="btn-primary w-full justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  詳細を見る
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* アクション */}
        <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => alert('保存機能は開発中です')}
            className="btn-secondary"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            結果を保存（開発中）
          </button>
          <Link href="/diagnosis" className="btn-secondary">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            最初からやり直す
          </Link>
        </div>
      </main>
    </div>
  );
}
