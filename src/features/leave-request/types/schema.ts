import z from 'zod';

export const createLeaveRequestSchema = z
  .object({
    validFrom: z.string().nonempty('Vui lòng chọn ngày bắt đầu'),
    validTo: z.string().nonempty('Vui lòng chọn ngày kết thúc'),
    type: z.string(),
    reason: z.string().min(1, 'Vui lòng nhập lý do'),
  })
  .refine(
    data => {
      const from = new Date(data.validFrom);
      const to = new Date(data.validTo);
      return !isNaN(from.getTime()) && !isNaN(to.getTime()) && from <= to;
    },
    {
      message: 'Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc',
      path: ['validTo'],
    },
  );

export type CreateLeaveRequestForm = z.infer<typeof createLeaveRequestSchema>;
