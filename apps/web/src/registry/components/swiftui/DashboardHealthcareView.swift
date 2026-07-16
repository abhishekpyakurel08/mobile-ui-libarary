import SwiftUI

struct DashboardHealthcareView: View {
    var variant: String = "default"
    
    var body: some View {
        VStack {
            Text("DashboardHealthcare Component")
                .foregroundColor(Tokens.text)
                .font(.body)
        }
        .padding()
        .background(Tokens.surface)
        .cornerRadius(Tokens.radiusMd)
        .overlay(
            RoundedRectangle(cornerRadius: Tokens.radiusMd)
                .stroke(Tokens.border, lineWidth: 1)
        )
    }
}
