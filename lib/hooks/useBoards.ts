"use client";

import { useUser } from "@clerk/nextjs";
import { boardDataService } from "../services";
import { useState } from "react";
import { Board } from "../supabase/models";
import { useSupabase } from "../supabase/SupabaseProvider";

export default function useBoards() {
  const { user } = useUser();
  const { supabase } = useSupabase();
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  async function createBoard(boardData: {
    title: string;
    description?: string;
    color?: string;
  }) {
    if (!user) throw new Error("User not found");

    setIsLoading(true);
    try {
      const newBoard = await boardDataService.createBoardWithDefaultColumns(
        supabase!,
        {
          ...boardData,
          user_id: user.id,
        }
      );
      setBoards((prevBoards) => [newBoard, ...prevBoards]);
    } catch (error) {
      setError(
        error instanceof Error ? error : new Error("Failed to create board")
      );
    } finally {
      setIsLoading(false);
    }
  }

  return { boards, isLoading, error, createBoard };
}
