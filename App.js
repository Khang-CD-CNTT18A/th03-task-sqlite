import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Modal,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import TaskRow from './src/components/TaskRow';

import {
  initDb,
  loadTasks,
  insertTask,
  updateTask,
  deleteTask,
  toggleTask,
} from './src/db/tasksDb';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [keyword, setKeyword] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);

  const refreshTasks = useCallback(async () => {
    const data = await loadTasks();
    setTasks(data);
  }, []);

  useEffect(() => {
    async function initialize() {
      try {
        await initDb();
        await refreshTasks();
        setReady(true);
      } catch (error) {
        setMessage('Không thể mở cơ sở dữ liệu.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [refreshTasks]);

  async function handleSave() {
    const value = title.trim();

    if (!value) {
      setMessage('Vui lòng nhập tên công việc.');
      return;
    }

    if (value.length > 200) {
      setMessage('Tên công việc tối đa 200 ký tự.');
      return;
    }

    if (busy) return;

    setBusy(true);
    setMessage('');

    try {
      if (editingId !== null) {
        await updateTask(editingId, value);
        setMessage('Đã cập nhật công việc.');
      } else {
        await insertTask(value);
        setMessage('Đã thêm công việc.');
      }

      setTitle('');
      setEditingId(null);
      await refreshTasks();
    } catch (error) {
      setMessage('Không thể lưu công việc.');
      console.error(error);
    } finally {
      setBusy(false);
    }
  }

  function handleEdit(task) {
    setEditingId(task.id);
    setTitle(task.title);
    setMessage('');
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle('');
    setMessage('');
  }

  async function confirmDelete() {
    if (!deleteTarget || busy) return;

    setBusy(true);

    try {
      await deleteTask(deleteTarget.id);

      if (editingId === deleteTarget.id) {
        cancelEdit();
      }

      setDeleteTarget(null);
      await refreshTasks();
      setMessage('Đã xóa công việc.');
    } catch (error) {
      setMessage('Không thể xóa công việc.');
      setDeleteTarget(null);
      console.error(error);
    } finally {
      setBusy(false);
    }
  }

  async function handleToggle(task) {
    if (busy) return;

    setBusy(true);

    try {
      await toggleTask(
        task.id,
        task.completed !== 1
      );

      await refreshTasks();
      setMessage('');
    } catch (error) {
      setMessage('Không thể cập nhật trạng thái.');
      console.error(error);
    } finally {
      setBusy(false);
    }
  }

  const filteredTasks = tasks.filter((task) =>
    task.title
      .toLowerCase()
      .includes(keyword.trim().toLowerCase())
  );

  const completedCount = tasks.filter(
    (task) => task.completed === 1
  ).length;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Quản lý công việc
        </Text>

        <Text style={styles.headerSub}>
          TH03 · React Native & SQLite
        </Text>

        <View style={styles.stats}>
          <Text style={styles.statText}>
            Tổng: {tasks.length}
          </Text>

          <Text style={styles.statText}>
            Hoàn thành: {completedCount}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>
          {editingId !== null
            ? 'Chỉnh sửa công việc'
            : 'Thêm công việc mới'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên công việc..."
          value={title}
          onChangeText={setTitle}
          maxLength={200}
        />

        <Pressable
          style={[
            styles.primaryButton,
            (!ready || busy) && styles.disabled,
          ]}
          disabled={!ready || busy}
          onPress={handleSave}
        >
          <Text style={styles.primaryText}>
            {editingId !== null
              ? 'Lưu thay đổi'
              : '+ Thêm công việc'}
          </Text>
        </Pressable>

        {editingId !== null && (
          <Pressable
            style={styles.cancelButton}
            onPress={cancelEdit}
          >
            <Text style={styles.cancelText}>
              Hủy chỉnh sửa
            </Text>
          </Pressable>
        )}

        {message !== '' && (
          <Text style={styles.message}>
            {message}
          </Text>
        )}

        <Text style={styles.label}>
          Danh sách công việc
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Tìm kiếm công việc..."
          value={keyword}
          onChangeText={setKeyword}
        />

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#6366F1"
          />
        ) : (
          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => String(item.id)}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <TaskRow
                task={item}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={setDeleteTarget}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>
                {keyword.trim()
                  ? 'Không tìm thấy công việc.'
                  : 'Chưa có công việc nào.'}
              </Text>
            }
            contentContainerStyle={styles.list}
          />
        )}
      </View>

      <Modal
        visible={deleteTarget !== null}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!busy) setDeleteTarget(null);
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>
              Xác nhận xóa
            </Text>

            <Text style={styles.dialogMessage}>
              Bạn có chắc muốn xóa công việc
              {' '}"{deleteTarget?.title}"?
            </Text>

            <View style={styles.dialogActions}>
              <Pressable
                style={styles.dialogCancel}
                disabled={busy}
                onPress={() => setDeleteTarget(null)}
              >
                <Text style={styles.cancelText}>
                  Hủy
                </Text>
              </Pressable>

              <Pressable
                style={styles.dialogDelete}
                disabled={busy}
                onPress={confirmDelete}
              >
                <Text style={styles.primaryText}>
                  Xóa
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#4F46E5',
    paddingTop: 52,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSub: {
    color: '#E0E7FF',
    marginTop: 5,
    fontSize: 14,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  statText: {
    color: '#FFFFFF',
    backgroundColor: '#6366F1',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 18,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: '#1E293B',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  disabled: {
    opacity: 0.5,
  },
  cancelButton: {
    alignItems: 'center',
    padding: 10,
  },
  cancelText: {
    color: '#475569',
    fontWeight: '600',
  },
  message: {
    color: '#4338CA',
    marginBottom: 8,
  },
  list: {
    paddingBottom: 24,
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 24,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },
  dialogTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  dialogMessage: {
    fontSize: 16,
    color: '#475569',
    marginVertical: 16,
  },
  dialogActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  dialogCancel: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  dialogDelete: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#DC2626',
  },
});