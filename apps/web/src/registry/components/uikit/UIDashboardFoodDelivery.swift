import UIKit

class UIDashboardFoodDelivery: UIView {
    var variant: String = "default"
    
    private let titleLabel: UILabel = {
        let label = UILabel()
        label.text = "DashboardFoodDelivery Component"
        label.textColor = UITokens.text
        label.font = UIFont.systemFont(ofSize: 16)
        label.translatesAutoresizingMaskIntoConstraints = false
        return label
    }()
    
    override init(frame: CGRect) {
        super.init(frame: frame)
        setupView()
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupView()
    }
    
    private func setupView() {
        backgroundColor = UITokens.surface
        layer.cornerRadius = UITokens.radiusMd
        layer.borderWidth = 1
        layer.borderColor = UITokens.border.cgColor
        
        addSubview(titleLabel)
        NSLayoutConstraint.activate([
            titleLabel.centerXAnchor.constraint(equalTo: centerXAnchor),
            titleLabel.centerYAnchor.constraint(equalTo: centerYAnchor)
        ])
    }
}
