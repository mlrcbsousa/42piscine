#include "../driver.h"

void	ft_swap(int *a, int *b);

int	main(int argc, char **argv)
{
	INPUTS("1", "2", "-5", "2147483647");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		int	a = atoi(in[i]), b = atoi(in[i + 1]);

		ft_swap(&a, &b);
		printf("swap(%s, %s) -> a = %d, b = %d\n", in[i], in[i + 1], a, b);
	}
	return (0);
}
