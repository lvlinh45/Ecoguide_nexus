import { Clapperboard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { NEXUS_INTRO_VIDEO_URL } from "@/data/nexusDefaults";

export function VideoShowcaseSection() {
  return (
    <section id="video" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <SectionHeading
        align="center"
        badge="Video giới thiệu"
        title="Khám phá hệ sinh thái NEXUS"
        description="Góc nhìn trực quan về mô hình kết nối 4 CLB sinh viên Đại học Nha Trang cùng doanh nghiệp Khánh Hòa."
        className="mb-6 sm:mb-8"
      />

      <Card className="mx-auto max-w-4xl overflow-hidden rounded-2xl border bg-card shadow-md">
        <CardContent className="p-2 sm:p-3">
          <div className="relative overflow-hidden rounded-xl bg-black">
            <video
              autoPlay
              muted
              loop
              controls
              preload="auto"
              playsInline
              width="100%"
              className="block w-full aspect-video object-contain bg-black"
            >
              <source src={NEXUS_INTRO_VIDEO_URL} type="video/mp4" />
              Trình duyệt của bạn không hỗ trợ phát video.
            </video>
          </div>
          <div className="mt-2.5 flex items-center justify-center gap-1.5 px-2 text-xs text-muted-foreground">
            <Clapperboard className="size-3.5 shrink-0 text-primary" />
            <span>
              Video giới thiệu tổng quan năng lực triển khai của mạng lưới CLB NEXUS
            </span>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
