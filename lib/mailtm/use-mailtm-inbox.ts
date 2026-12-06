"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  deleteMailTmAccount,
  fetchMessageDetail,
  fetchMessages,
  provisionMailTmMailbox,
  refreshMailTmToken,
} from "./client";
import {
  clearMailTmSession,
  loadMailTmSession,
  saveMailTmSession,
} from "./session-storage";
import type {
  MailTmMessageDetail,
  MailTmMessageSummary,
  MailTmSession,
} from "./types";
import { MAILTM_POLL_INTERVAL_SECONDS } from "./constants";

export const useMailTmInbox = () => {
  const [session, setSession] = useState<MailTmSession | null>(null);
  const [messages, setMessages] = useState<MailTmMessageSummary[]>([]);
  const [totalMessages, setTotalMessages] = useState(0);
  const [selected, setSelected] = useState<MailTmMessageDetail | null>(null);
  const [loadingMailbox, setLoadingMailbox] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState(
    MAILTM_POLL_INTERVAL_SECONDS
  );
  const sessionRef = useRef<MailTmSession | null>(null);
  const refreshInboxRef = useRef<() => Promise<void>>(async () => {});
  const selectMessageRef =
    useRef<(summary: MailTmMessageSummary) => Promise<void>>(async () => {});
  const knownMessageIdsRef = useRef<Set<string>>(new Set());
  const inboxSeededRef = useRef(false);
  const [pendingNewMail, setPendingNewMail] =
    useState<MailTmMessageSummary | null>(null);
  const [pendingNewMailCount, setPendingNewMailCount] = useState(0);

  sessionRef.current = session;

  const resetInboxTracking = useCallback(() => {
    knownMessageIdsRef.current = new Set();
    inboxSeededRef.current = false;
    setPendingNewMail(null);
    setPendingNewMailCount(0);
  }, []);

  const applyMessagesFromFetch = useCallback((items: MailTmMessageSummary[]) => {
    if (!inboxSeededRef.current) {
      for (const item of items) {
        knownMessageIdsRef.current.add(item.id);
      }
      inboxSeededRef.current = true;
      return;
    }

    const newcomers = items.filter(
      (item) => !knownMessageIdsRef.current.has(item.id)
    );
    for (const item of items) {
      knownMessageIdsRef.current.add(item.id);
    }
    if (newcomers.length > 0) {
      const latest = newcomers[0];
      setPendingNewMail(latest);
      setPendingNewMailCount(newcomers.length);
      void selectMessageRef.current(latest);
    }
  }, []);

  const ensureToken = useCallback(async (current: MailTmSession) => {
    try {
      await fetchMessages(current.token, 1);
      return current.token;
    } catch (err) {
      const status = (err as { status?: number }).status;
      if (status !== 401 && status !== 403) throw err;
      const token = await refreshMailTmToken(current.address, current.password);
      const next = { ...current, token };
      saveMailTmSession(next);
      setSession(next);
      return token;
    }
  }, []);

  const refreshInbox = useCallback(async () => {
    const current = sessionRef.current;
    if (!current) return;
    setLoadingMessages(true);
    setError(null);
    try {
      const token = await ensureToken(current);
      const { items, total } = await fetchMessages(token, 1);
      applyMessagesFromFetch(items);
      setMessages(items);
      setTotalMessages(total);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingMessages(false);
    }
  }, [applyMessagesFromFetch, ensureToken]);

  refreshInboxRef.current = refreshInbox;

  const refreshInboxAndResetTimer = useCallback(async () => {
    await refreshInbox();
    setSecondsUntilRefresh(MAILTM_POLL_INTERVAL_SECONDS);
  }, [refreshInbox]);

  const createMailbox = useCallback(async (): Promise<MailTmSession | null> => {
    setLoadingMailbox(true);
    setError(null);
    setSelected(null);
    setMessages([]);
    resetInboxTracking();
    try {
      const created = await provisionMailTmMailbox();
      const next: MailTmSession = {
        accountId: created.accountId,
        address: created.address,
        password: created.password,
        token: created.token,
        createdAt: Date.now(),
      };
      saveMailTmSession(next);
      setSession(next);
      sessionRef.current = next;
      await refreshInbox();
      return next;
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      return null;
    } finally {
      setLoadingMailbox(false);
    }
  }, [refreshInbox, resetInboxTracking]);

  const applyExistingSession = useCallback(async (): Promise<MailTmSession | null> => {
    const saved = loadMailTmSession();
    if (!saved) return null;
    setSession(saved);
    sessionRef.current = saved;
    await refreshInbox();
    return saved;
  }, [refreshInbox]);

  const discardMailbox = useCallback(async () => {
    const current = sessionRef.current;
    if (!current) return;
    setLoadingMailbox(true);
    setError(null);
    try {
      try {
        const token = await ensureToken(current);
        await deleteMailTmAccount(token, current.accountId);
      } catch {
        // ignore
      }
      clearMailTmSession();
      setSession(null);
      setMessages([]);
      setSelected(null);
      setTotalMessages(0);
      resetInboxTracking();
    } finally {
      setLoadingMailbox(false);
    }
  }, [ensureToken, resetInboxTracking]);

  const selectMessage = useCallback(
    async (summary: MailTmMessageSummary) => {
      const current = sessionRef.current;
      if (!current) return;
      setLoadingDetail(true);
      setError(null);
      try {
        const token = await ensureToken(current);
        const detail = await fetchMessageDetail(token, summary.id);
        setSelected(detail);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoadingDetail(false);
      }
    },
    [ensureToken]
  );

  selectMessageRef.current = selectMessage;

  useEffect(() => {
    const saved = loadMailTmSession();
    if (saved) {
      setSession(saved);
      sessionRef.current = saved;
    }
  }, []);

  useEffect(() => {
    if (!session) {
      setSecondsUntilRefresh(MAILTM_POLL_INTERVAL_SECONDS);
      return;
    }

    void refreshInboxRef.current();
    setSecondsUntilRefresh(MAILTM_POLL_INTERVAL_SECONDS);

    const tickTimer = window.setInterval(() => {
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          void refreshInboxRef.current();
          return MAILTM_POLL_INTERVAL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(tickTimer);
  }, [session]);

  return {
    session,
    messages,
    totalMessages,
    selected,
    loadingMailbox,
    loadingMessages,
    loadingDetail,
    error,
    setError,
    createMailbox,
    applyExistingSession,
    discardMailbox,
    refreshInbox: refreshInboxAndResetTimer,
    secondsUntilRefresh,
    selectMessage,
    setSelected,
    pendingNewMail,
    pendingNewMailCount,
  };
};