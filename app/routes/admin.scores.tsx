// The scoreboard's scores, written by the staff.
import { useQueryClient } from "@tanstack/react-query";
import { Save, Trophy } from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { AdminGate, BackToAdmin, PageHeader } from "~/components/admin/ui";
import { LoadingState } from "~/components/shared/LoadingState";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { errorMessage, mutate } from "~/lib/naru";
import { SCORES_KEY, type TeamScore, useTeamScores } from "~/lib/scores";

export function meta() {
  return [
    { title: "팀 점수" },
    { name: "description", content: "전광판의 팀 점수를 입력합니다" },
  ];
}

function ScoresForm() {
  const queryClient = useQueryClient();
  const { data } = useTeamScores();
  // Only what was typed over: the rest keeps showing what is on the board.
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  if (!data) return <LoadingState message="점수를 불러오는 중..." />;

  const save = async (event: FormEvent) => {
    event.preventDefault();
    const scores: Record<string, number> = {};
    for (const [team, value] of Object.entries(typed)) {
      if (!/^-?\d+$/.test(value.trim())) {
        toast.error("점수는 숫자로 입력해 주세요");
        return;
      }
      scores[team] = Number(value);
    }
    setSaving(true);
    try {
      const next = await mutate<TeamScore[]>("scores:set", { scores });
      queryClient.setQueryData(SCORES_KEY, next);
      setTyped({});
      toast.success("전광판 점수를 바꿨습니다");
    } catch (error) {
      toast.error(errorMessage(error, "점수를 저장하지 못했습니다"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-5">
        <form onSubmit={save} className="space-y-4">
          {data.map((team) => (
            <div key={team.team} className="flex items-center gap-3">
              <Label
                htmlFor={`score-${team.team}`}
                className="w-16 shrink-0 text-base font-semibold"
              >
                {team.name}
              </Label>
              <Input
                id={`score-${team.team}`}
                inputMode="text"
                autoComplete="off"
                className="tabular-nums"
                value={typed[team.team] ?? String(team.score)}
                onChange={(e) =>
                  setTyped({ ...typed, [team.team]: e.target.value })
                }
              />
            </div>
          ))}
          <p className="text-sm text-muted-foreground">
            -999부터 9999까지 넣을 수 있습니다. 다른 멤버의 화면에는 1분 안에
            바뀝니다.
          </p>
          <Button
            type="submit"
            className="w-full"
            disabled={saving || !Object.keys(typed).length}
          >
            <Save className="h-4 w-4" />
            저장
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function AdminScores() {
  return (
    <AdminGate need="staff">
      <div className="container mx-auto py-8 px-4 max-w-5xl">
        <BackToAdmin />
        <PageHeader
          eyebrow="운영"
          icon={Trophy}
          title="팀 점수"
          description="화면 위 전광판의 점수를 입력해요"
          tone="primary"
        />
        <ScoresForm />
      </div>
    </AdminGate>
  );
}
