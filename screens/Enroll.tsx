import React, { useState } from 'react';
import {View,Text,Button,StyleSheet,ScrollView,TextInput,TouchableOpacity,Alert,} from 'react-native';

type CourseItem = {
	id: string;
	name: string;
	price: number;
	duration: string; // '6 month' or '6 week'
};

const SIX_MONTH_PRICE = 1500;
const SIX_WEEK_PRICE = 750;

const COURSES: CourseItem[] = [
	{ id: 'FirstAid', name: 'First Aid', price: SIX_MONTH_PRICE, duration: '6 month' },
	{ id: 'Sewing', name: 'Sewing', price: SIX_MONTH_PRICE, duration: '6 month' },
	{ id: 'Landscaping', name: 'Landscaping', price: SIX_MONTH_PRICE, duration: '6 month' },
	{ id: 'LifeSkills', name: 'Life Skills', price: SIX_MONTH_PRICE, duration: '6 month' },
	{ id: 'ChildMinding', name: 'Child Minding', price: SIX_WEEK_PRICE, duration: '6 week' },
	{ id: 'Cooking', name: 'Cooking', price: SIX_WEEK_PRICE, duration: '6 week' },
	{ id: 'Garden', name: 'Garden Maintenance', price: SIX_WEEK_PRICE, duration: '6 week' },
];

function formatCurrency(amount: number) {
	return `R ${amount.toFixed(2)}`;
}

export default function Enroll({ route, navigation }: any) {
	const [fullName, setFullName] = useState('');
	const [phone, setPhone] = useState('');
	const [email, setEmail] = useState('');
	const [selectedIds, setSelectedIds] = useState<string[]>([]);

	const [quote, setQuote] = useState<{
		subtotal: number;
		discountRate: number;
		discountAmount: number;
		afterDiscount: number;
		vat: number;
		total: number;
	} | null>(null);

	const toggleCourse = (id: string) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
	};

	const calculateQuote = () => {
		if (selectedIds.length === 0) {
			Alert.alert('No course selected', 'Please select at least one course to calculate a quote.');
			return;
		}

		const selected = COURSES.filter((c) => selectedIds.includes(c.id));
		const subtotal = selected.reduce((s, c) => s + c.price, 0);

		let discountRate = 0;
		if (selected.length === 2) discountRate = 0.05;
		else if (selected.length === 3) discountRate = 0.1;
		else if (selected.length > 3) discountRate = 0.15;

		const discountAmount = subtotal * discountRate;
		const afterDiscount = subtotal - discountAmount;
		const vat = afterDiscount * 0.15;
		const total = afterDiscount + vat;

		setQuote({ subtotal, discountRate, discountAmount, afterDiscount, vat, total });
	};

	const submitRequest = () => {
		if (!fullName || !phone || !email) {
			Alert.alert('Missing details', 'Please enter your name, phone and email so we can contact you.');
			return;
		}
		if (selectedIds.length === 0) {
			Alert.alert('No course selected', 'Please select at least one course to request a consultant.');
			return;
		}

		// For now, just show an alert confirming request; in a real app you'd send this to a server
		Alert.alert('Request submitted', 'A consultant will contact you to complete the booking.');
		// Optionally navigate back or reset form
		navigation.goBack();
	};

	const selectedCourses = COURSES.filter((c) => selectedIds.includes(c.id));
     
	return (
		<ScrollView contentContainerStyle={styles.container}>
			<Text style={styles.title}>Course Enrolment Request</Text>

			<Text style={styles.fieldLabel}>Full name</Text>
			<TextInput value={fullName} onChangeText={setFullName} style={styles.input} placeholder="e.g. Jane Doe" />

			<Text style={styles.fieldLabel}>Phone number</Text>
			<TextInput value={phone} onChangeText={setPhone} style={styles.input} placeholder="e.g. 071 000 0000" keyboardType="phone-pad" />

			<Text style={styles.fieldLabel}>Email address</Text>
			<TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="e.g. jane@example.com" keyboardType="email-address" />

			<Text style={[styles.sectionTitle, { marginTop: 16 }]}>Select course(s)</Text>
			{COURSES.map((c) => {
				const checked = selectedIds.includes(c.id);
				return (
					<TouchableOpacity key={c.id} style={styles.courseRow} onPress={() => toggleCourse(c.id)}>
						<View style={[styles.checkbox, checked && styles.checkboxChecked]}>{checked ? <Text style={styles.checkMark}>✓</Text> : null}</View>
						<View style={{ flex: 1 }}>
							<Text style={styles.courseName}>{c.name} <Text style={styles.courseDuration}>({c.duration})</Text></Text>
						</View>
						<Text style={styles.coursePrice}>{formatCurrency(c.price)}</Text>
					</TouchableOpacity>
				);
			})}

			<View style={{ marginTop: 20 }}>
				<Button title="Calculate Quote" onPress={calculateQuote} />
			</View>

			{quote ? (
				<View style={styles.invoice}>
					<Text style={styles.invoiceTitle}>Quoted Fee (estimate)</Text>
					<Text>Subtotal: {formatCurrency(quote.subtotal)}</Text>
					<Text>Discount ({(quote.discountRate * 100).toFixed(0)}%): -{formatCurrency(quote.discountAmount)}</Text>
					<Text>After discount: {formatCurrency(quote.afterDiscount)}</Text>
					<Text>VAT (15%): {formatCurrency(quote.vat)}</Text>
					<Text style={styles.total}>Total (incl. VAT): {formatCurrency(quote.total)}</Text>

					<Text style={{ marginTop: 8, fontWeight: '600' }}>Selected courses:</Text>
					{selectedCourses.map((c) => (
						<Text key={c.id}>• {c.name} — {formatCurrency(c.price)}</Text>
					))}
				</View>
			) : null}

			<View style={{ marginTop: 20 }}>
				<Button title="Request Consultant" onPress={submitRequest} />
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
    flexGrow: 1,
    backgroundColor: "#f6fff7", // subtle off-white with a green tint
    padding: 20,
    alignItems: "stretch",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1b5e20", // deep natural green
    marginBottom: 14,
    textAlign: "center",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  fieldLabel: {
    color: "#1b5e20",
    marginTop: 8,
    marginBottom: 4,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cfcfcf",
    color: "#212121", // near-black text
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2e7d32", // vibrant green
    marginTop: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#cde8d5",
    paddingBottom: 4,
  },

  courseRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#1b5e20",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },

  checkboxChecked: {
    backgroundColor: "#2e7d32",
    borderColor: "#2e7d32",
  },

  checkMark: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },

  courseName: {
    fontSize: 16,
    color: "#212121",
    fontWeight: "500",
  },

  courseDuration: {
    fontSize: 13,
    color: "#1b5e20",
    fontWeight: "400",
  },

  coursePrice: {
    fontSize: 14,
    color: "#2e7d32",
    fontWeight: "700",
  },

  invoice: {
    marginTop: 20,
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cfcfcf",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  invoiceTitle: {
    fontWeight: "700",
    fontSize: 16,
    color: "#1b5e20",
    marginBottom: 8,
    textTransform: "uppercase",
  },

  total: {
    marginTop: 8,
    fontWeight: "700",
    color: "#000000", // black for emphasis
    fontSize: 16,
    textAlign: "right",
  },
});