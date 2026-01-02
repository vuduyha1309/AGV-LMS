"Use Client"

import { useMutation } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

// Domain Imports

// UI Imports
import { FormHeader } from "@/app/(dashboard)/components/courses/courseFormHeader"
import CourseFormTabsList from "@/app/(dashboard)/components/courses/courseFormTabsList"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"

import createCourse from "src/app/(dashboard)/mutations/createCourse"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "src/app/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "src/app/components/ui/form"
import { Input } from "src/app/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "src/app/components/ui/select"
import { Tabs, TabsContent } from "src/app/components/ui/tabs"
import { Textarea } from "src/app/components/ui/textarea"
import { CreateCourseInput, CreateCourseSchema } from "src/data/course/course.schema"
import { CATEGORY_OPTIONS, LEVEL_OPTIONS, STATUS_OPTIONS } from "src/lib/constants"
// eslint-disable-next-line max-lines-per-function
export function CourseCreateForm() {
  const router = useRouter()
  const [createCourseMutation, { isPending }] = useMutation(createCourse)

  const form = useForm<CreateCourseInput>({
    resolver: zodResolver(CreateCourseSchema),
    defaultValues: {
      title: "",
      description: "",
      status: CourseStatus.DRAFT,
      level: CourseLevel.BEGINNER,
      categoryType: CategoryType.OTHER,
    },
  })

  async function onSubmit(values: CreateCourseInput) {
    try {
      await createCourseMutation(values)
      toast.success("Tạo khóa học thành công!")
      router.push("/teacher/courses")
    } catch (error) {
      toast.error("Lỗi hệ thống. Vui lòng thử lại sau.")
      console.error(error)
    }
  }

  const isSubmitting = isPending || form.formState.isSubmitting

  return (
    <div className="space-y-8 px-4 lg:px-6 pb-20">
      {/* --- HEADER --- */}
      <FormHeader isSubmitting={isSubmitting} onSubmit={form.handleSubmit(onSubmit)} />

      {/* --- TABS --- */}
      <Tabs defaultValue="basic" className="w-full space-y-8">
        <CourseFormTabsList />

        <TabsContent value="basic">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card className="border-border shadow-xl shadow-gray-100/20 dark:shadow-none rounded-3xl bg-card text-card-foreground gap-6 py-6 text-sm overflow-hidden">
                <CardHeader className="bg-muted/30 border-b p-8">
                  <CardTitle className="font-medium text-xl">Thông Tin Khóa Học</CardTitle>
                  <CardDescription>
                    Cấu hình thông tin chính cho chương trình học mới của bạn.
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-8 space-y-8">
                  {/* Row 1: Title & Category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem className="space-y-2">
                          <FormLabel className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                            Tiêu Đề Khóa Học *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="ví dụ: Thành thạo Công nghệ hiện đại"
                              className="form-input-style bg-muted/30"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="categoryType"
                      render={({ field }) => (
                        <FormItem className="space-y-2">
                          <FormLabel className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                            Danh Mục
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="form-input-style bg-background">
                                <SelectValue placeholder="Chọn Danh Mục" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-xl border-border shadow-lg">
                              {Object.entries(CATEGORY_OPTIONS).map(([key, label]) => (
                                <SelectItem
                                  key={key}
                                  value={key}
                                  className="cursor-pointer font-medium"
                                >
                                  {label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Row 2: Level & Status */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="level"
                      render={({ field }) => (
                        <FormItem className="space-y-2">
                          <FormLabel className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                            Mức Độ Khó
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="form-input-style bg-background">
                                <SelectValue placeholder="Chọn mức độ" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-xl border-border shadow-lg">
                              {Object.entries(LEVEL_OPTIONS).map(([key, label]) => (
                                <SelectItem
                                  key={key}
                                  value={key}
                                  className="cursor-pointer font-medium"
                                >
                                  {label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem className="space-y-2">
                          <FormLabel className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                            Trạng Thái Xuất Bản
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="form-input-style bg-background">
                                <SelectValue placeholder="Chọn trạng thái" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-xl border-border shadow-lg">
                              {Object.entries(STATUS_OPTIONS).map(([key, label]) => (
                                <SelectItem
                                  key={key}
                                  value={key}
                                  className="cursor-pointer font-medium"
                                >
                                  {label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Row 3: Description */}
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                          Tổng Quan Khóa Học
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Viết bản tóm tắt hấp dẫn mô tả những gì sinh viên sẽ học..."
                            className="min-h-[160px] rounded-2xl border-border bg-background p-4 text-sm font-medium focus:ring-primary focus:border-primary resize-none leading-relaxed"
                            {...field}
                            value={field.value ?? ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </form>
          </Form>
        </TabsContent>
      </Tabs>
    </div>
  )
}
