"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchMailbox,
  fetchMessageDetail,
  provisionGrabMailAddress,
} from "./client";
import {
  clearGrabMailSession,
  loadGrabMailSession,
  saveGrabMailSession,
} from "./session-storage";
import { GRABMAIL_POLL_INTERVAL_SECONDS } from "./constants";
import type {
  GrabMailSession,
  TempMailMessageDetail,
  TempMailMessageSummary,
} from "./types";

export const useGrabMailInbox = () => {
  const [session, setSession] = useState<GrabMailSession | null>(null);
  const [messages, setMessages] = useState<TempMailMessageSummary[]>([]);
  const [totalMessages, setTotalMessages] = useState(0);
  const [selected, setSelected] = useState<TempMailMessageDetail | null>(null);
  const [loadingMailbox, setLoadingMailbox] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState(
    GRABMAIL_POLL_INTERVAL_SECONDS
  );
  const sessionRef = useRef<GrabMailSession | null>(null);
  const refreshInboxRef = useRef<() => Promise<void>>(async () => {});
  const selectMessageRef =
    useRef<(summary: TempMailMessageSummary) => Promise<void>>(async () => {});
  const knownMessageIdsRef = useRef<Set<string>>(new Set());
  const inboxSeededRef = useRef(false);
  const [pendingNewMail, setPendingNewMail] =
    useState<TempMailMessageSummary | null>(null);
  const [pendingNewMailCount, setPendingNewMailCount] = useState(0);

  sessionRef.current = session;

  const resetInboxTracking = useCallback(() => {
    knownMessageIdsRef.current = new Set();
    inboxSeededRef.current = false;
    setPendingNewMail(null);
    setPendingNewMailCount(0);
  }, []);

  const applyMessagesFromFetch = useCallback(
    (items: TempMailMessageSummary[]) => {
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
    },
    []
  );

  const refreshInbox = useCallback(async () => {
    const current = sessionRef.current;
    if (!current) return;
    setLoadingMessages(true);
    setError(null);
    try {
      const { items, total } = await fetchMailbox(current.address);
      applyMessagesFromFetch(items);
      setMessages(items);
      setTotalMessages(total);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingMessages(false);
    }
  }, [applyMessagesFromFetch]);

  refreshInboxRef.current = refreshInbox;

  const refreshInboxAndResetTimer = useCallback(async () => {
    await refreshInbox();
    setSecondsUntilRefresh(GRABMAIL_POLL_INTERVAL_SECONDS);
  }, [refreshInbox]);

  const createMailbox = useCallback(async (): Promise<GrabMailSession | null> => {
    setLoadingMailbox(true);
    setError(null);
    setSelected(null);
    setMessages([]);
    resetInboxTracking();
    try {
      const address = provisionGrabMailAddress();
      const next: GrabMailSession = {
        address,
        createdAt: Date.now(),
      };
      saveGrabMailSession(next);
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

  const applyExistingSession = useCallback(async (): Promise<GrabMailSession | null> => {
    const saved = loadGrabMailSession();
    if (!saved) return null;
    setSession(saved);
    sessionRef.current = saved;
    await refreshInbox();
    return saved;
  }, [refreshInbox]);

  const discardMailbox = useCallback(async () => {
    clearGrabMailSession();
    setSession(null);
    sessionRef.current = null;
    setMessages([]);
    setSelected(null);
    setTotalMessages(0);
    resetInboxTracking();
    setError(null);
  }, [resetInboxTracking]);

  const selectMessage = useCallback(
    async (summary: TempMailMessageSummary) => {
      const current = sessionRef.current;
      if (!current) return;
      setLoadingDetail(true);
      setError(null);
      try {
        const detail = await fetchMessageDetail(current.address, summary.id);
        setSelected(detail);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoadingDetail(false);
      }
    },
    []
  );

  selectMessageRef.current = selectMessage;

  useEffect(() => {
    const saved = loadGrabMailSession();
    if (saved) {
      setSession(saved);
      sessionRef.current = saved;
    }
  }, []);

  useEffect(() => {
    if (!session) {
      setSecondsUntilRefresh(GRABMAIL_POLL_INTERVAL_SECONDS);
      return;
    }

    void refreshInboxRef.current();
    setSecondsUntilRefresh(GRABMAIL_POLL_INTERVAL_SECONDS);

    const tickTimer = window.setInterval(() => {
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          void refreshInboxRef.current();
          return GRABMAIL_POLL_INTERVAL_SECONDS;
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