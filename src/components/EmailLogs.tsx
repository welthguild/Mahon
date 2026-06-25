import { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { 
  Mail, Clock, CheckCircle2, XCircle, AlertCircle, Copy, Check, Search, Trash2, Database, ArrowLeft
} from 'lucide-react';
import { motion } from 'motion/react';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {},
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

interface EmailLog {
  id: string;
  recipient: string;
  recipientName: string;
  template: string;
  subject: string;
  status: 'pending' | 'sent' | 'failed';
  messageId: string;
  error?: string;
  createdAt: any;
  updatedAt: any;
}

export default function EmailLogs({ onBack }: { onBack?: () => void }) {
  const [logs, setLogs] = useState<EmailLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    // Listen for Firestore real-time updates ordered by newest first
    const logsRef = collection(db, 'email_logs');
    const q = query(logsRef, orderBy('createdAt', 'desc'), limit(100));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docsList: EmailLog[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        docsList.push({
          id: doc.id,
          recipient: data.recipient || 'unknown',
          recipientName: data.recipientName || '',
          template: data.template || 'unknown',
          subject: data.subject || '',
          status: data.status || 'pending',
          messageId: data.messageId || '',
          error: data.error || '',
          createdAt: data.createdAt,
          updatedAt: data.updatedAt
        });
      });
      setLogs(docsList);
      setLoading(false);
    }, (error) => {
      setLoading(false);
      handleFirestoreError(error, OperationType.GET, 'email_logs');
    });

    return () => unsubscribe();
  }, []);

  const handleCopy = (text: string, id: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const getStatusBadge = (status: 'pending' | 'sent' | 'failed') => {
    switch (status) {
      case 'sent':
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider bg-emerald-950/40 text-emerald-400 border border-emerald-900/40">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Sent</span>
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider bg-rose-950/40 text-rose-400 border border-rose-900/40">
            <XCircle className="w-3.5 h-3.5" />
            <span>Failed</span>
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider bg-amber-950/40 text-amber-400 border border-amber-900/40 animate-pulse">
            <Clock className="w-3.5 h-3.5" />
            <span>Pending</span>
          </span>
        );
    }
  };

  const formatTimestamp = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  // Filter logs based on search term
  const filteredLogs = logs.filter(log => {
    const term = searchTerm.toLowerCase();
    return (
      log.recipient.toLowerCase().includes(term) ||
      log.recipientName.toLowerCase().includes(term) ||
      log.template.toLowerCase().includes(term) ||
      log.messageId.toLowerCase().includes(term) ||
      (log.error && log.error.toLowerCase().includes(term))
    );
  });

  return (
    <div className="flex flex-col space-y-6 w-full text-white">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-5 gap-4">
        <div className="flex items-center space-x-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 border border-neutral-800 hover:border-white transition-all text-neutral-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div>
            <h2 className="text-2xl font-bold tracking-tight uppercase">Email Transmission Logs</h2>
            <p className="text-xs text-neutral-400 font-mono mt-1">REAL-TIME FIRESTORE SYNCHRONIZATION</p>
          </div>
        </div>

        {/* Database Status Tag */}
        <div className="flex items-center space-x-3 self-start md:self-auto">
          <span className="inline-flex items-center space-x-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            <Database className="w-3.5 h-3.5 text-sky-400" />
            <span>Firestore: Connected</span>
          </span>
          <span className="h-2 w-2 bg-emerald-500 animate-pulse"></span>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
          <Search className="w-4 h-4" />
        </div>
        <input 
          type="text"
          placeholder="Filter logs by recipient email, name, template, or message ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-neutral-950 border border-neutral-800 pl-10 pr-4 py-3 text-sm font-mono focus:border-white focus:outline-none transition-colors text-white placeholder:text-neutral-600 rounded-none"
        />
      </div>

      {/* Logs Table Container */}
      <div className="border border-neutral-800 bg-neutral-950 overflow-hidden rounded-none">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-8 h-8 border-2 border-neutral-800 border-t-white rounded-full animate-spin"></div>
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Awaiting database sync...</p>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center space-y-3">
            <Mail className="w-8 h-8 text-neutral-700" />
            <div className="text-sm font-bold uppercase tracking-wider">No Transmission Records</div>
            <p className="text-xs text-neutral-500 max-w-sm">
              {searchTerm ? "No email logs match your search filters." : "No email requests have been processed yet. Send an email via the dispatch dashboard to generate logs."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-900/50 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  <th className="py-4 px-4 font-bold">Recipient</th>
                  <th className="py-4 px-4 font-bold">Template</th>
                  <th className="py-4 px-4 font-bold">Status</th>
                  <th className="py-4 px-4 font-bold">Message ID</th>
                  <th className="py-4 px-4 font-bold text-right">Created At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900 text-xs font-mono">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-neutral-900/20 transition-all group">
                    <td className="py-4 px-4 max-w-[180px]">
                      <div className="font-bold text-neutral-200 overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {log.recipient}
                      </div>
                      {log.recipientName && (
                        <div className="text-[11px] text-neutral-500 mt-0.5 overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                          {log.recipientName}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 border border-neutral-800 bg-neutral-900/50 text-neutral-400 uppercase text-[10px] font-semibold tracking-wider">
                        {log.template}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col space-y-1">
                        {getStatusBadge(log.status)}
                        {log.status === 'failed' && log.error && (
                          <div className="text-[10px] text-rose-500 max-w-xs break-all border-l border-rose-900/50 pl-1.5 mt-1 leading-relaxed">
                            {log.error}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 max-w-[200px]">
                      {log.messageId ? (
                        <div className="flex items-center space-x-2 min-w-0">
                          <span className="text-[11px] text-neutral-400 select-all font-mono overflow-x-auto whitespace-nowrap flex-grow" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                            {log.messageId}
                          </span>
                          <button 
                            onClick={() => handleCopy(log.messageId, log.id)}
                            className="p-1 border border-neutral-800 hover:border-neutral-500 hover:bg-neutral-900 text-neutral-500 hover:text-white transition-all rounded-none shrink-0"
                            title="Copy Message ID"
                          >
                            {copiedId === log.id ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      ) : (
                        <span className="text-neutral-600">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right max-w-[150px]">
                      <div className="text-neutral-400 font-mono text-[11px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {formatTimestamp(log.createdAt)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
