import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const INITIAL_TASKS = [
  {
    id: "setup",
    title: "環境構築",
    detail: "Node.js、Expo、Android端末でアプリを起動する"
  },
  {
    id: "ui",
    title: "画面作成",
    detail: "React NativeのView、Text、StyleSheetで見た目を作る"
  },
  {
    id: "state",
    title: "状態管理",
    detail: "useStateでチェック状態や入力内容を画面に反映する"
  },
  {
    id: "readme",
    title: "README整理",
    detail: "作った内容、使った技術、学びを自分の言葉で残す"
  }
];

export default function App() {
  const [completedIds, setCompletedIds] = useState(["setup"]);
  const [memo, setMemo] = useState(
    "最初の目標: Androidで起動し、画面を1つ編集して変化を確認する。"
  );

  const completedCount = completedIds.length;
  const progress = useMemo(
    () => Math.round((completedCount / INITIAL_TASKS.length) * 100),
    [completedCount]
  );

  const toggleTask = (taskId) => {
    setCompletedIds((currentIds) => {
      if (currentIds.includes(taskId)) {
        return currentIds.filter((id) => id !== taskId);
      }
      return [...currentIds, taskId];
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f4ef" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Portfolio10</Text>
          <Text style={styles.title}>スマホアプリ学習ログ</Text>
          <Text style={styles.subtitle}>
            ExpoとReact Nativeで作る、最初のポートフォリオ用ミニアプリ。
          </Text>
        </View>

        <View style={styles.progressPanel}>
          <View>
            <Text style={styles.panelLabel}>進捗</Text>
            <Text style={styles.progressText}>{progress}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressNote}>
            {completedCount} / {INITIAL_TASKS.length} 項目完了
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>学習チェックリスト</Text>
          {INITIAL_TASKS.map((task) => {
            const isDone = completedIds.includes(task.id);
            return (
              <TouchableOpacity
                key={task.id}
                activeOpacity={0.8}
                onPress={() => toggleTask(task.id)}
                style={[styles.taskCard, isDone && styles.taskCardDone]}
              >
                <View style={[styles.checkbox, isDone && styles.checkboxDone]}>
                  <Text style={styles.checkboxText}>{isDone ? "✓" : ""}</Text>
                </View>
                <View style={styles.taskTextBlock}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.taskDetail}>{task.detail}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>今日のメモ</Text>
          <TextInput
            multiline
            value={memo}
            onChangeText={setMemo}
            placeholder="学んだこと、詰まったこと、次に調べることを書く"
            placeholderTextColor="#8a8178"
            style={styles.memoInput}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f7f4ef"
  },
  container: {
    padding: 20,
    paddingBottom: 36
  },
  header: {
    marginBottom: 20
  },
  kicker: {
    color: "#49635a",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8
  },
  title: {
    color: "#20201d",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36
  },
  subtitle: {
    color: "#5f5a53",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10
  },
  progressPanel: {
    backgroundColor: "#ffffff",
    borderColor: "#e3ddd4",
    borderRadius: 8,
    borderWidth: 1,
    padding: 18,
    marginBottom: 24
  },
  panelLabel: {
    color: "#5f5a53",
    fontSize: 13,
    fontWeight: "700"
  },
  progressText: {
    color: "#20201d",
    fontSize: 38,
    fontWeight: "800",
    marginTop: 4
  },
  progressBar: {
    backgroundColor: "#ebe4db",
    borderRadius: 999,
    height: 10,
    marginTop: 14,
    overflow: "hidden"
  },
  progressFill: {
    backgroundColor: "#d66a3f",
    height: "100%"
  },
  progressNote: {
    color: "#5f5a53",
    fontSize: 13,
    marginTop: 10
  },
  section: {
    marginTop: 2,
    marginBottom: 22
  },
  sectionTitle: {
    color: "#20201d",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12
  },
  taskCard: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#e3ddd4",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 10,
    minHeight: 82,
    padding: 14
  },
  taskCardDone: {
    borderColor: "#95b8a3"
  },
  checkbox: {
    alignItems: "center",
    borderColor: "#8a8178",
    borderRadius: 6,
    borderWidth: 2,
    height: 28,
    justifyContent: "center",
    marginRight: 12,
    width: 28
  },
  checkboxDone: {
    backgroundColor: "#49635a",
    borderColor: "#49635a"
  },
  checkboxText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800"
  },
  taskTextBlock: {
    flex: 1
  },
  taskTitle: {
    color: "#20201d",
    fontSize: 16,
    fontWeight: "800"
  },
  taskDetail: {
    color: "#5f5a53",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4
  },
  memoInput: {
    backgroundColor: "#ffffff",
    borderColor: "#e3ddd4",
    borderRadius: 8,
    borderWidth: 1,
    color: "#20201d",
    fontSize: 15,
    lineHeight: 22,
    minHeight: 138,
    padding: 14
  }
});
