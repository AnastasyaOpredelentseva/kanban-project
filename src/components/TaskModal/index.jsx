import { useEffect } from 'react'
import { Button, Form, Input, Modal, Select } from 'antd'

const STATUS_OPTIONS = [
  { value: 'todo', label: 'Todo' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

export function TaskModal({ open, mode, initialTask, initialStatus, onClose, onSubmit }) {
  const [form] = Form.useForm()
  const isEdit = mode === 'edit'

  useEffect(() => {
    if (!open) return
    form.setFieldsValue({
      title: initialTask?.title ?? '',
      description: initialTask?.description ?? '',
      status: initialTask?.status ?? initialStatus ?? 'todo',
    })
  }, [open, form, initialTask, initialStatus])

  return (
    <Modal
      open={open}
      title={isEdit ? 'Edit task' : 'Add task'}
      onCancel={onClose}
      destroyOnClose
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          onClick={() => {
            form
              .validateFields()
              .then((values) => {
                onSubmit?.({
                  title: values.title,
                  description: values.description ?? '',
                  status: values.status,
                })
              })
              .catch(() => {})
          }}
        >
          {isEdit ? 'Save' : 'Add'}
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, whitespace: true, message: 'Please enter a title' }]}
        >
          <Input placeholder="e.g. Implement drag and drop" />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <Input.TextArea placeholder="What needs to be done?" autoSize={{ minRows: 3, maxRows: 8 }} />
        </Form.Item>

        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select options={STATUS_OPTIONS} />
        </Form.Item>
      </Form>
    </Modal>
  )
}

