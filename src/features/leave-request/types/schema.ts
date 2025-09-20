import z from 'zod';

export const createLeaveRequestSchema = z
  .object({
    validFrom: z.string().nonempty('leaveRequest.createScreen.validation.validFromRequired'),
    validTo: z.string().nonempty('leaveRequest.createScreen.validation.validToRequired'),
    type: z.string(),
    reason: z.string().min(1, 'leaveRequest.createScreen.validation.reasonRequired'),
  })
  .refine(
    data => {
      const from = new Date(data.validFrom);
      const to = new Date(data.validTo);
      return !isNaN(from.getTime()) && !isNaN(to.getTime()) && from <= to;
    },
    {
      message: 'leaveRequest.createScreen.validation.invalidDateRange',
      path: ['validTo'],
    },
  );

export type CreateLeaveRequestForm = z.infer<typeof createLeaveRequestSchema>;
