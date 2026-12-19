#include "../driver.h"

int	ft_ten_queens_puzzle(void);

int	main(void)
{
	int	n = ft_ten_queens_puzzle();

	printf("%d solutions\n", n);
	return (0);
}
